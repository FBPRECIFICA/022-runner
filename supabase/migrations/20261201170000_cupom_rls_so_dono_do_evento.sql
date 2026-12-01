-- Fecha brecha: a política aceitava "OR organizer_id = auth.uid()", o que deixava um organizador
-- criar/ver/editar cupom apontando pro evento de OUTRO organizador. Agora só o dono do evento.
DROP POLICY IF EXISTS "Organizadores gerenciam cupons" ON coupons;
CREATE POLICY "Organizadores gerenciam cupons" ON coupons
  FOR ALL
  USING (EXISTS (SELECT 1 FROM events WHERE events.id = coupons.event_id AND events.organizer_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM events WHERE events.id = coupons.event_id AND events.organizer_id = auth.uid()));
