import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Compass, Flame, ShoppingBag, Sparkles, User } from 'lucide-react';
import { getContactUrl, instagram, products } from '@/lib/catalog';
import { Instagram } from '@/components/InstagramIcon';

export const metadata: Metadata = {
  title: 'Links Oficiais',
  description: 'Acesse o Método SoulFit Life, acompanhamento individualizado, loja de suplementos e e-book de receitas da FitLife.',
};

const logoWhite = encodeURI('/images/Logotipo FitLife branco com folha verde-1.png');

const quickLinks = [
  {
    href: '/acompanhamento/',
    title: 'Acompanhamento Individualizado',
    sub: 'Dieta, treino, 5 pilares e diagnóstico rápido',
    icon: Compass,
  },
  {
    href: '/loja/',
    title: `Loja de Suplementos (${products.length} itens)`,
    sub: 'Curadoria FitLife com consulta direta',
    icon: ShoppingBag,
  },
  {
    href: '/receitas/',
    title: 'E-book: 7 Receitas Fit Pós-Treino',
    sub: 'Quantidades por porção e tabela nutricional',
    icon: BookOpen,
  },
  {
    href: '/victor-montalvao/',
    title: 'Conheça Victor Montalvão',
    sub: 'CRN 26150 · Consultório, musculação e Jiu-Jitsu',
    icon: User,
  },
  {
    href: '/',
    title: 'Site Oficial FitLife',
    sub: 'Explore o ecossistema completo',
    icon: Sparkles,
  },
];

export default function LinksPage() {
  const contactHref = getContactUrl('Olá! Vim pelo link da bio da FitLife e gostaria de saber mais sobre o Método SoulFit Life.');

  return (
    <main id="conteudo" className="bio-page">
      <div className="bio-bg" aria-hidden="true">
        <div className="stage-lines" />
        <div className="bio-glow" />
      </div>

      <div className="bio-shell">
        <header className="bio-header">
          <Link href="/" className="bio-logo" aria-label="FitLife — início">
            <img src={logoWhite} alt="FitLife" width={140} height={73} />
          </Link>

          <div className="bio-avatar">
            <img
              src="/victor/B80F3D01-D7F3-4429-929C-EA9924B4DFA0.jpg"
              alt="Victor Montalvão"
              fetchPriority="high"
            />
          </div>

          <span className="bio-badge">CRN 26150 · NUTRICIONISTA ESPORTIVO</span>
          <h1>VICTOR MONTALVÃO</h1>
          <p>
            Criador do <strong>Método SoulFit Life</strong> — alimentação, treino e hábitos integrados para a sua melhor performance.
          </p>
        </header>

        {/* Destaque principal para a Landing Page de Tráfego / Conversão */}
        <Link href="/metodo/" className="bio-featured">
          <img
            src="/victor/IMG_5764.jpg"
            alt="Método SoulFit Life"
            className="bio-featured-bg"
          />
          <div className="bio-featured-scrim" aria-hidden="true" />
          <div className="bio-featured-content">
            <span className="bio-featured-tag">
              <Flame size={13} /> DESTAQUE PRINCIPAL
            </span>
            <strong>Método SoulFit Life</strong>
            <span>Conheça a metodologia completa e faça seu diagnóstico</span>
          </div>
          <span className="bio-featured-arrow" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </Link>

        {/* Lista de links */}
        <nav className="bio-links" aria-label="Links principais da FitLife">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="bio-link-row">
                <span className="bio-link-icon">
                  <Icon size={17} />
                </span>
                <div className="bio-link-text">
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
                <ArrowUpRight size={16} className="bio-link-arrow" />
              </Link>
            );
          })}
        </nav>

        {/* CTA direto */}
        <a
          href={contactHref}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-lime full-width bio-cta"
        >
          <Instagram size={17} /> Falar diretamente com a equipe
        </a>

        <footer className="bio-footer">
          <a href={instagram} target="_blank" rel="noopener noreferrer">
            @soul.fitlife
          </a>
          <span>·</span>
          <span>© {new Date().getFullYear()} FitLife</span>
        </footer>
      </div>
    </main>
  );
}
