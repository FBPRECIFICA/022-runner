-- URGENTE 01/12 — Cupons: cada cupom só no seu evento (Notion: "URGENTE — Cupons: cada cupom só no seu evento").
-- 1) liga os cupons sem evento ao evento certo; 2) backup + remoção dos cupons de corridas já realizadas;
-- 3) event_id obrigatório; 4) apply_coupon_to_registration só aceita cupom do evento da inscrição,
--    e recusa cupom sem evento ou de evento que já passou.
-- Não toca em registrations: o histórico de uso fica em registrations.coupon_code (texto, sem FK),
-- e o "Demonstrativo de Uso de Cupons" já é montado a partir das inscrições.

-- 1) Cupons sem evento → evento certo
UPDATE coupons SET event_id = '85d97fe8-e3d6-4159-bdda-a447c084860a'          -- Rústica Força Total (20/12)
 WHERE event_id IS NULL
   AND organizer_id = 'f2ca8465-d0c7-4141-b35a-4fcf35d947ae'
   AND code IN ('MOVERUN15','MAYHARA20','EVELYN15','EMPORIO15','OTICA','BRUTOS10','ALEX15','CORREFOFO15');

UPDATE coupons SET event_id = '2d4d7f3e-0c42-4e5b-9db6-609fe060877e'          -- Gaivota Run 2027
 WHERE event_id IS NULL
   AND organizer_id = '128ccb37-9bd8-4211-b86e-1fc0036b9485'
   AND code = 'EQUIPECALANGOS';

UPDATE coupons SET event_id = 'f5b7e2de-e3c3-42f5-a2b0-f3a709247edd'          -- Arena MMP (vai pra limpeza abaixo)
 WHERE event_id IS NULL
   AND organizer_id IS NULL
   AND code IN ('ALUNOARENA15','CHEKINARENA10');

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM coupons WHERE event_id IS NULL) THEN
    RAISE EXCEPTION 'Ainda existe cupom sem evento — abortando.';
  END IF;
END $$;

-- 2) Corridas já realizadas: Arena MMP, Balneário Run, 1ª Corrida Solidária
CREATE TABLE backup_coupons_20261201 AS
SELECT c.*, now() AS backed_up_at
  FROM coupons c
 WHERE c.event_id IN ('f5b7e2de-e3c3-42f5-a2b0-f3a709247edd',
                      'fa9e580b-3a7b-4dac-9e75-287c0b76ef54',
                      'a75e39c3-2eff-45b8-89db-d27e90c51af8');
ALTER TABLE backup_coupons_20261201 ENABLE ROW LEVEL SECURITY;  -- igual aos backups anteriores: só service role lê

DELETE FROM coupons
 WHERE event_id IN ('f5b7e2de-e3c3-42f5-a2b0-f3a709247edd',
                    'fa9e580b-3a7b-4dac-9e75-287c0b76ef54',
                    'a75e39c3-2eff-45b8-89db-d27e90c51af8')
   AND id IN (SELECT id FROM backup_coupons_20261201);

-- 3) Cupom novo só com evento definido
ALTER TABLE coupons ALTER COLUMN event_id SET NOT NULL;

-- 4) Pagamento: cupom só vale no seu evento, antes da corrida
CREATE OR REPLACE FUNCTION public.apply_coupon_to_registration(p_registration_id uuid, p_code text)
 RETURNS TABLE(ok boolean, message text, discount_amount numeric, base_amount numeric, platform_fee numeric, total_amount numeric, confirmed boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  c coupons%ROWTYPE;
  reg registrations%ROWTYPE;
  v_event_date timestamp;
  v_discount numeric;
  v_base numeric;
  v_fee numeric;
  v_price numeric;
  v_confirmed boolean;
BEGIN
  SELECT * INTO reg FROM registrations WHERE id = p_registration_id;
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 'Inscricao nao encontrada.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  IF reg.user_id IS NOT NULL AND auth.uid() IS NOT NULL AND reg.user_id IS DISTINCT FROM auth.uid() THEN
    RETURN QUERY SELECT false, 'Voce nao tem permissao para aplicar cupom nesta inscricao.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  IF reg.status NOT IN ('pending', 'awaiting_payment') THEN
    RETURN QUERY SELECT false, 'Essa inscricao nao esta mais aguardando pagamento.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  IF reg.elderly_discount THEN
    RETURN QUERY SELECT false, 'Desconto de idoso 60+ (Lei 10.741/2003, Art. 23) ja aplicado e nao pode ser combinado com cupom.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  -- Busca o cupom já preso ao evento da inscrição: código de outro evento (ou sem evento)
  -- responde igual a código inexistente.
  SELECT * INTO c FROM coupons
   WHERE upper(code) = upper(p_code)
     AND event_id IS NOT NULL
     AND event_id = reg.event_id
   LIMIT 1;
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 'Cupom invalido para este evento.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  IF c.active IS FALSE THEN
    RETURN QUERY SELECT false, 'Cupom inativo.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  IF c.valid_until IS NOT NULL AND c.valid_until < now() THEN
    RETURN QUERY SELECT false, 'Cupom expirado.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  IF c.max_uses IS NOT NULL AND c.current_uses >= c.max_uses THEN
    RETURN QUERY SELECT false, 'Cupom esgotado.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  -- Evento já realizado: events.date é horário de Brasília (sem fuso). Vale até o fim do dia da corrida.
  SELECT date INTO v_event_date FROM events WHERE id = c.event_id;
  IF v_event_date IS NULL OR v_event_date::date < (now() AT TIME ZONE 'America/Sao_Paulo')::date THEN
    RETURN QUERY SELECT false, 'Cupom expirado: este evento ja foi realizado.', NULL::numeric, NULL::numeric, NULL::numeric, NULL::numeric, false;
    RETURN;
  END IF;

  v_price := COALESCE(reg.registration_type_price, reg.distance_price, reg.amount, 0);

  IF c.discount_type = 'fixed' THEN
    v_discount := LEAST(c.discount_value, v_price);
  ELSE
    v_discount := ROUND(v_price * (c.discount_value / 100.0), 2);
  END IF;

  v_base := v_price - v_discount;
  IF v_base <= 0 THEN
    v_fee := 0;
  ELSE
    v_fee := ROUND(v_price * 0.10, 2);
  END IF;

  v_confirmed := (v_base + v_fee) = 0;

  UPDATE registrations
  SET coupon_code = upper(p_code),
      discount_amount = v_discount,
      base_amount = v_base,
      platform_fee = v_fee,
      amount = v_base + v_fee,
      status = CASE WHEN v_confirmed THEN 'confirmed' ELSE status END
  WHERE id = p_registration_id;

  IF v_confirmed THEN
    UPDATE coupons SET current_uses = COALESCE(current_uses, 0) + 1 WHERE id = c.id;
  END IF;

  RETURN QUERY SELECT true, 'Cupom aplicado com sucesso.', v_discount, v_base, v_fee, v_base + v_fee, v_confirmed;
END;
$function$;
