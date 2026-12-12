import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, Plus } from 'lucide-react';
import { conversation, instagram } from '@/lib/catalog';
import { victorCredentials } from '@/lib/results';
import { VictorSpotlight } from '@/components/VictorSpotlight';
import { InteractiveCost } from '@/components/InteractiveCost';
import { InteractivePillars, type PillarPanel } from '@/components/InteractivePillars';
import { ResultsShowcase } from '@/components/BeforeAfter';
import { QuickDiagnostic } from '@/components/QuickDiagnostic';
import { Eyebrow, FAQ } from '@/components/Common';

export const metadata: Metadata = {
  title: 'Método SoulFit Life — Alimentação, Treino e Hábitos',
  description:
    'Metodologia integral desenvolvida por Victor Montalvão (CRN 26150) unindo alimentação de fácil adesão, treino estratégico e hábitos para performance física e esportiva.',
};

const logoWhite = encodeURI('/images/Logotipo FitLife branco com folha verde-1.png');

const lpPillars: PillarPanel[] = [
  {
    n: '01',
    tag: 'ALIMENTAÇÃO',
    title: 'Nutrição de fácil adesão',
    text: 'Cardápio personalizado para sua rotina, com substituições inteligentes para controlar a fome e eliminar o ciclo de dietas restritivas.',
    image: '/images/nutricao.webp',
    pos: '50% 45%',
    href: '#diagnostico',
    ctaLabel: 'Fazer diagnóstico rápido',
  },
  {
    n: '02',
    tag: 'TREINO',
    title: 'Treinamento estratégico',
    text: 'Estrutura ajustada ao seu nível e disponibilidade — com foco em emagrecimento, hipertrofia, definição ou rendimento esportivo.',
    image: '/victor/IMG_5765.jpg',
    pos: '50% 20%',
    href: '#diagnostico',
    ctaLabel: 'Fazer diagnóstico rápido',
  },
  {
    n: '03',
    tag: 'HÁBITOS',
    title: 'Sono, energia e rotina blindada',
    text: 'Ajuste dos pilares que sustentam seus hormônios, sua recuperação muscular e a sua consistência mesmo nas semanas mais corridas.',
    image: '/victor/10B0C320-F20C-4C0C-AB38-0C1137DB62B7.jpg',
    pos: '50% 22%',
    href: '#diagnostico',
    ctaLabel: 'Fazer diagnóstico rápido',
  },
  {
    n: '04',
    tag: 'ACOMPANHAMENTO',
    title: 'Olhar humano e ajustes contínuos',
    text: 'Nada de protocolo abandonado. Acompanhamento próximo para avaliar respostas do organismo e evoluir sua estratégia junto com você.',
    image: '/victor/5F38F5A9-76D8-4D7B-8335-1C41BC560E6C.jpg',
    pos: '50% 18%',
    href: '#diagnostico',
    ctaLabel: 'Fazer diagnóstico rápido',
  },
];

export default function MetodoLandingPage() {
  return (
    <main id="conteudo" className="lp-page">
      {/* Barra superior minimalista sem fuga de cliques */}
      <header className="lp-topbar">
        <div className="container lp-topbar-inner">
          <Link href="/" aria-label="FitLife — início" className="lp-brand">
            <img src={logoWhite} alt="FitLife" width={118} height={62} />
          </Link>
          <a href="#diagnostico" className="button button-lime lp-top-cta">
            Fazer diagnóstico <ArrowDown size={15} />
          </a>
        </div>
      </header>

      {/* Palco central cinematográfico com Victor */}
      <VictorSpotlight />

      {/* Quebra de objeção com crossfade de fundo */}
      <InteractiveCost />

      {/* 4 pilares expansíveis */}
      <InteractivePillars
        eyebrow="DENTRO DO MÉTODO SOULFIT LIFE"
        heading={
          <>
            TUDO O QUE SUSTENTA
            <br />
            SUA EVOLUÇÃO REAL.
          </>
        }
        subcopy={
          <>
            Explore cada pilar da metodologia desenvolvida por Victor Montalvão
            <br />
            para construir resultado físico e performance sem efeito sanfona.
          </>
        }
        items={lpPillars}
      />

      {/* Prova social: Antes e Depois interativo + Depoimentos */}
      <ResultsShowcase />

      {/* Credenciais rápidas */}
      <section className="section victor-credentials-band">
        <div className="container">
          <div className="section-heading reveal">
            <div>
              <Eyebrow>QUEM CONDUZ O SEU PROCESSO</Eyebrow>
              <h2>
                CIÊNCIA NO CONSULTÓRIO.
                <br />
                RESULTADO NA PRÁTICA.
              </h2>
            </div>
            <p>
              Victor Montalvão une formação técnica em nutrição esportiva
              <br />à rotina diária de treino e competição em alto nível.
            </p>
          </div>
          <div className="credentials-grid">
            {victorCredentials.map((c) => (
              <article key={c.code} className="credential-card reveal">
                <span>{c.code}</span>
                <h3>{c.title}</h3>
                <p>{c.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnóstico interativo para fechamento */}
      <QuickDiagnostic />

      {/* FAQ focado em quebra de objeção */}
      <section className="section container shop-faq">
        <div>
          <Eyebrow>PERGUNTAS FREQUENTES</Eyebrow>
          <h2>
            TIRE SUAS
            <br />
            DÚVIDAS.
          </h2>
        </div>
        <FAQ
          items={[
            {
              q: 'O Método SoulFit Life serve para iniciantes ou só para atletas?',
              a: 'Serve para ambos. O método é 100% adaptado ao seu momento atual — seja você alguém começando do zero, voltando a treinar ou buscando elevar sua performance esportiva.',
            },
            {
              q: 'Preciso cortar tudo o que gosto ou seguir dieta restritiva?',
              a: 'Não. Construímos uma alimentação de fácil adesão, com opções de substituição práticas para que você consiga manter o plano inclusive nos fins de semana e na rotina corrida.',
            },
            {
              q: 'Como recebo meu planejamento e os valores dos planos?',
              a: 'Basta concluir o diagnóstico rápido acima ou chamar diretamente nossa equipe. Apresentamos o formato de acompanhamento, as etapas e os valores disponíveis para o seu objetivo.',
            },
            {
              q: 'Preciso comprar suplementos para participar?',
              a: 'Não é obrigatório. A suplementação só entra quando realmente agrega estratégia ao seu objetivo e cabe no seu orçamento.',
            },
          ]}
        />
      </section>

      {/* Rodapé minimalista de Landing Page */}
      <footer className="lp-footer">
        <div className="container lp-footer-inner">
          <img src={logoWhite} alt="FitLife" width={116} height={60} />
          <p>Método SoulFit Life · Nutrição Esportiva, Treino e Hábitos · CRN 26150</p>
          <div className="lp-footer-links">
            <a href={conversation} target="_blank" rel="noopener noreferrer">
              Falar com a equipe <Plus size={14} />
            </a>
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              @soul.fitlife
            </a>
            <Link href="/">Ir para o site completo</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
