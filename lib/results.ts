export type Transformation = {
  id: string;
  tag: string;
  title: string;
  period: string;
  summary: string;
  beforeImage?: string;
  afterImage?: string;
  beforeLabel: string;
  afterLabel: string;
};

export type Testimonial = {
  id: string;
  name: string;
  context: string;
  quote: string;
};

export type Credential = {
  code: string;
  title: string;
  detail: string;
};

/**
 * Substitua `beforeImage` e `afterImage` pelos caminhos das fotos reais
 * em `/results/...` assim que o Victor enviar o material de Antes e Depois.
 */
export const transformations: Transformation[] = [
  {
    id: 'recomposicao',
    tag: 'EMAGRECIMENTO & RECOMPOSIÇÃO',
    title: 'Redução de gordura sem dieta restritiva',
    period: '12 semanas de Método SoulFit Life',
    summary: 'Ajuste calórico progressivo, substituições práticas para a rotina de trabalho e treino de força estruturado.',
    beforeLabel: 'Início do protocolo',
    afterLabel: 'Após 12 semanas',
  },
  {
    id: 'hipertrofia',
    tag: 'HIPERTROFIA & DEFINIÇÃO',
    title: 'Ganho de massa magra e densidade muscular',
    period: '16 semanas de acompanhamento',
    summary: 'Superávit controlado, periodização de cargas, organização do sono e suplementação pontual sem desperdício.',
    beforeLabel: 'Antes do ajuste',
    afterLabel: 'Após 16 semanas',
  },
  {
    id: 'performance',
    tag: 'PERFORMANCE ESPORTIVA',
    title: 'Condicionamento, energia e recuperação',
    period: '10 semanas de preparação',
    summary: 'Estratégia pré e pós-treino voltada a rendimento em treinos intensos, redução de fadiga e constância semanal.',
    beforeLabel: 'Sem estratégia',
    afterLabel: 'Em alta performance',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Aluno SoulFit Life',
    context: 'Emagrecimento & Rotina Corrida',
    quote: 'Pela primeira vez consegui seguir um plano alimentar sem sofrer e sem abandonar no fim de semana. O acompanhamento próximo faz toda a diferença quando a rotina aperta.',
  },
  {
    id: 't2',
    name: 'Aluno SoulFit Life',
    context: 'Hipertrofia & Definição',
    quote: 'Eu treinava há mais de dois anos sem ver evolução real. Em poucos meses ajustando dieta, treino e sono com o Victor, meu físico e minha disposição mudaram completamente.',
  },
  {
    id: 't3',
    name: 'Atleta SoulFit Life',
    context: 'Performance Esportiva',
    quote: 'A diferença de ser acompanhado por quem vive o esporte na prática é absurda. Minha recuperação entre treinos e meu gás no tatame subiram de nível.',
  },
];

/**
 * Credenciais e formações de Victor Montalvão.
 * Atualize os nomes exatos de instituições/pós-graduações assim que confirmados.
 */
export const victorCredentials: Credential[] = [
  {
    code: 'CRN 26150',
    title: 'Nutricionista Esportivo',
    detail: 'Atuação clínica e esportiva focada em composição corporal, metabolismo e performance humana.',
  },
  {
    code: 'MÉTODO',
    title: 'Criador do Método SoulFit Life',
    detail: 'Metodologia integral que conecta alimentação de fácil adesão, treinamento estratégico e construção de hábitos.',
  },
  {
    code: 'ESPORTE',
    title: 'Atleta Faixa-Preta de Jiu-Jitsu (IBJJF)',
    detail: 'Campeão no Salvador Fall International Open IBJJF, unindo teoria científica à exigência real da competição.',
  },
  {
    code: 'ATUALIZAÇÃO',
    title: 'Nutrição Integrativa & Congressos',
    detail: 'Participação ativa em encontros como o Meeting Internacional de Nutrição Esportiva.',
  },
];
