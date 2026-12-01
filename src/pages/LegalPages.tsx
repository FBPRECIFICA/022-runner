import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';

// Texto oficial — Notion: "Criar páginas Termos de Uso, Privacidade e Contato no site da 022Runners".
// Mudar aqui só com texto aprovado; não é o termo de aceite da inscrição (TermoResponsabilidade, v1.0).

const MAIL = 'atendimento@022runners.com.br';
const Mail = () => <a href={`mailto:${MAIL}`} className="text-[#C9A84C] hover:underline break-words">{MAIL}</a>;

function Page({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <div className="bg-white">
      <Helmet><title>{title}</title></Helmet>
      <div className="container mx-auto px-4 py-10 md:py-14 max-w-3xl">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">{title}</h1>
        {updated && <p className="text-sm text-gray-500 mt-1">Última atualização: {updated}</p>}
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-gray-700">{children}</div>
      </div>
    </div>
  );
}

function S({ t, children }: { t: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-bold text-gray-900 mb-1">{t}</h2>
      {children}
    </section>
  );
}

const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc pl-5 space-y-1">{items.map((i, n) => <li key={n}>{i}</li>)}</ul>
);

export function TermsPage() {
  return (
    <Page title="Termos de Uso da 022Runners" updated="01/12/2026">
      <S t="1. Quem somos">
        <p>A 022Runners é uma plataforma de inscrição em eventos de corrida e caminhada. CNPJ 70.365.799/0001-03. Endereço: Estrada Francisco da Cruz Nunes, 5982, sala 0204, Piratininga, Niterói/RJ, CEP 24350-310. Contato: <Mail />.</p>
      </S>
      <S t="2. Papel da plataforma">
        <p>A 022Runners faz a ponte entre atletas e organizadores. Cada evento é criado, organizado e realizado pelo organizador indicado na página do evento, que é responsável pelo percurso, pela segurança, pelo kit, pela retirada, pelo regulamento e por eventuais mudanças de data, local ou cancelamento da prova.</p>
      </S>
      <S t="3. Cadastro e inscrição">
        <p>Para se inscrever, o atleta informa dados verdadeiros e completos. A inscrição é pessoal e só pode ser transferida nas condições previstas no regulamento do evento. Menores de 18 anos só participam conforme as regras do regulamento e com autorização do responsável. Ao se inscrever, o atleta lê e aceita o termo de aceite e o regulamento do evento.</p>
      </S>
      <S t="4. Valores e pagamento">
        <p>O valor da inscrição e a taxa da plataforma são mostrados antes do pagamento. O pagamento é processado pelo Asaas, por Pix ou pelos meios disponíveis na tela de pagamento. A inscrição só é confirmada depois que o pagamento é aprovado. Com a confirmação, o atleta recebe por e-mail o número de peito e as informações de retirada do kit.</p>
      </S>
      <S t="5. Cupons de desconto">
        <p>Cada cupom vale somente para o evento ao qual pertence, dentro da validade e do limite de usos definidos pelo organizador. Cupom não pode ser usado em outro evento.</p>
      </S>
      <S t="6. Cancelamento, transferência e reembolso">
        <p>As regras seguem o regulamento de cada evento e a legislação aplicável, incluindo o Código de Defesa do Consumidor. Pedidos devem ser feitos pelo e-mail <Mail />, informando nome completo, evento e número de inscrição.</p>
      </S>
      <S t="7. Retirada do kit e participação">
        <p>A retirada do kit, as datas e os locais são definidos pelo organizador e informados na página do evento e no e-mail de confirmação. O atleta deve apresentar o e-mail ou o número de peito e, quando exigido, documento com foto.</p>
      </S>
      <S t="8. Saúde e responsabilidade do atleta">
        <p>O atleta declara estar apto à prática de atividade física e é responsável por avaliar suas condições de saúde, conforme o termo de aceite e o regulamento do evento.</p>
      </S>
      <S t="9. Uso do site">
        <p>O atleta e o organizador se comprometem a usar a plataforma de forma correta, sem fraude, sem tentar acessar dados de outras pessoas e sem prejudicar o funcionamento do site. O conteúdo da plataforma (marca, textos, imagens e código) pertence à 022Runners ou a seus parceiros.</p>
      </S>
      <S t="10. Alterações destes termos">
        <p>Estes termos podem ser atualizados. A versão em vigor é sempre a publicada nesta página, com a data de atualização.</p>
      </S>
      <S t="11. Foro">
        <p>Aplica-se a legislação brasileira. Em relações de consumo, vale o foro do domicílio do consumidor, conforme o Código de Defesa do Consumidor.</p>
      </S>
      <S t="12. Contato">
        <p><Mail /></p>
      </S>
    </Page>
  );
}

export function PrivacyPage() {
  return (
    <Page title="Política de Privacidade da 022Runners" updated="01/12/2026">
      <S t="1. Quem trata seus dados">
        <p>A 022Runners, CNPJ 70.365.799/0001-03, Estrada Francisco da Cruz Nunes, 5982, sala 0204, Piratininga, Niterói/RJ, é a responsável pelo tratamento dos dados pessoais coletados neste site, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018). Canal para assuntos de privacidade: <Mail />.</p>
      </S>
      <S t="2. Quais dados coletamos">
        <List items={[
          'Dados de cadastro e inscrição: nome completo, CPF, data de nascimento, e-mail, telefone, cidade, tamanho de camiseta, equipe e as informações pedidas pelo evento.',
          'Dados do pagamento: valor, forma de pagamento e situação da cobrança. Os dados do cartão, quando usados, são tratados pelo Asaas e não ficam guardados por nós.',
          'Declarações feitas no termo de aceite, com data e hora do aceite.',
          'Dados de uso do site, como páginas acessadas e tipo de aparelho, para segurança e funcionamento.',
        ]} />
      </S>
      <S t="3. Para que usamos">
        <List items={[
          'Fazer e confirmar a inscrição e enviar o número de peito, lembretes e avisos do evento.',
          'Processar o pagamento e aplicar cupons.',
          'Repassar ao organizador os dados necessários para realizar o evento: lista de inscritos, kit, check-in e resultado.',
          'Atender pedidos e dúvidas pelo atendimento.',
          'Cumprir obrigações legais e proteger a plataforma contra fraude.',
        ]} />
      </S>
      <S t="4. Base legal">
        <p>Tratamos os dados para executar o contrato de inscrição, cumprir obrigações legais, atender interesse legítimo (segurança e prevenção a fraudes) e, quando necessário, com o seu consentimento.</p>
      </S>
      <S t="5. Com quem compartilhamos">
        <List items={[
          'O organizador do evento em que você se inscreveu.',
          'O Asaas, que processa pagamentos.',
          'Provedores de hospedagem, banco de dados e envio de e-mail que fazem o site funcionar.',
          'Autoridades, quando a lei exigir.',
        ]} />
        <p className="mt-2">Não vendemos seus dados.</p>
      </S>
      <S t="6. Quanto tempo guardamos">
        <p>Guardamos os dados pelo tempo necessário para a inscrição, o evento, o atendimento e o cumprimento de obrigações legais e fiscais. Depois disso, eliminamos ou anonimizamos.</p>
      </S>
      <S t="7. Seus direitos">
        <p>Você pode pedir: confirmação de que tratamos seus dados, acesso, correção, anonimização ou eliminação quando cabível, portabilidade, informação sobre com quem compartilhamos e a revogação de consentimento. Envie o pedido para <Mail /> com seu nome completo e CPF para confirmarmos sua identidade.</p>
      </S>
      <S t="8. Segurança">
        <p>Usamos medidas técnicas e administrativas para proteger os dados, como acesso restrito e conexão segura. Nenhum sistema é totalmente livre de riscos, e em caso de incidente relevante avisaremos as pessoas e a autoridade, conforme a lei.</p>
      </S>
      <S t="9. Menores de idade">
        <p>Inscrições de menores de 18 anos devem ser feitas com a participação e autorização do responsável legal.</p>
      </S>
      <S t="10. Transferência internacional">
        <p>Alguns provedores de tecnologia podem armazenar dados fora do Brasil. Nesses casos, usamos provedores que adotam padrões adequados de proteção.</p>
      </S>
      <S t="11. Alterações">
        <p>Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta página, com a data de atualização.</p>
      </S>
    </Page>
  );
}

export function ContactPage() {
  return (
    <Page title="Fale com a 022Runners">
      <p>
        Atendimento: <Mail /><br />
        WhatsApp: <a href="https://wa.me/5522974044125" target="_blank" rel="noreferrer" className="text-[#C9A84C] hover:underline">(22) 97404-4125</a>
      </p>
      <p>
        022Runners<br />
        CNPJ 70.365.799/0001-03<br />
        Estrada Francisco da Cruz Nunes, 5982, sala 0204<br />
        Piratininga, Niterói/RJ, CEP 24350-310
      </p>
      <p>Para dúvidas sobre uma inscrição, informe seu nome completo, o evento e o número de inscrição. Para assuntos de privacidade e dados pessoais, escreva para o mesmo e-mail.</p>
    </Page>
  );
}
