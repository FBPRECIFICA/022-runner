// Dados oficiais da empresa (Notion: "Colocar CNPJ, endereço e e-mail oficial no site da 022Runners").
// O e-mail de confirmação (supabase/functions/send-email) tem uma cópia própria destes dados.
export const COMPANY = {
  name: '022Runners',
  cnpj: '70.365.799/0001-03',
  address: 'Estrada Francisco da Cruz Nunes, 5982, sala 0204 – Piratininga, Niterói/RJ – CEP 24350-310',
  email: 'atendimento@022runners.com.br',
};

export const COMPANY_LINE = `${COMPANY.name} · CNPJ ${COMPANY.cnpj} · ${COMPANY.address} · ${COMPANY.email}`;
