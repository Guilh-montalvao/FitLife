import Link from 'next/link';
import { Plus } from 'lucide-react';
import { featured, products, instagram } from '@/lib/catalog';
import { ProductCard } from '@/components/ProductCard';
import { ResultsShowcase } from '@/components/BeforeAfter';
import { VictorSpotlight } from '@/components/VictorSpotlight';
import { InteractivePillars, type PillarPanel } from '@/components/InteractivePillars';
import { InteractiveCost } from '@/components/InteractiveCost';
import { brandIcon, ContactCTA, Eyebrow } from '@/components/Common';
const homePillars: PillarPanel[] = [
 { n:'01', tag:'NUTRIÇÃO', title:'Alimentação de fácil adesão', text:'Cardápio ajustado às suas preferências, com substituições inteligentes para controlar a fome e sustentar resultados sem terrorismo nutricional.', image:'/images/nutricao.webp', pos:'50% 45%', href:'/acompanhamento/', ctaLabel:'Ver como funciona' },
 { n:'02', tag:'TREINO', title:'Treino estratégico', text:'Planejamento direcionado ao seu nível e objetivo — emagrecimento, hipertrofia, definição ou rendimento esportivo no tatame e na academia.', image:'/victor/IMG_5764.jpg', pos:'50% 22%', href:'/acompanhamento/', ctaLabel:'Conhecer o método' },
 { n:'03', tag:'ACOMPANHAMENTO', title:'Hábitos & olhar humano', text:'Sono, recuperação, rotina blindada e ajustes contínuos feitos de perto conforme o seu organismo responde semana a semana.', image:'/victor/10B0C320-F20C-4C0C-AB38-0C1137DB62B7.jpg', pos:'50% 22%', href:'/acompanhamento/', ctaLabel:'Iniciar diagnóstico' },
 { n:'04', tag:'SUPLEMENTAÇÃO', title:'Curadoria com critério', text:'Apenas o que soma à sua estratégia — sem gastar com modismos ou produtos que não fazem sentido para o seu momento.', image:'/images/suplementos.webp', pos:'65% center', href:'/loja/', ctaLabel:'Explorar a loja' }
];
const communityPhotos = [
 { src:'/victor/IMG_5779.jpg', alt:'Victor Montalvão sorrindo na academia entre treinos', pos:'50% 20%' },
 { src:'/victor/IMG_5783.jpg', alt:'Victor Montalvão se hidratando durante o treino', pos:'50% 22%' },
 { src:'/victor/DSC_0217.jpg', alt:'Victor Montalvão no consultório FitLife', pos:'50% 20%' },
 { src:'/victor/84901117-DE98-45D2-AD04-BE38F8E43FE0.jpg', alt:'Victor Montalvão com kimono azul de Jiu-Jitsu', pos:'50% 18%' }
];
export default function Home() { return <main id="conteudo">
 <section className="hero"><img className="hero-background" src="/images/hero.webp" alt="Alimentos frescos em cerâmica verde, sobre pedra clara" fetchPriority="high" data-parallax/><div className="hero-content container"><div className="hero-copy"><Eyebrow>MÉTODO SOULFIT LIFE · ALIMENTAÇÃO, TREINO E HÁBITOS</Eyebrow><h1>MÉTODO,<br/>ROTINA E<br/><span>PERFORMANCE.</span></h1><p>O Método SoulFit Life é a metodologia integral desenvolvida por Victor Montalvão — unindo alimentação de fácil adesão, treino estratégico e hábitos sólidos para levar você à sua melhor performance física e esportiva.</p><div className="hero-buttons"><Link className="button button-green" href="/acompanhamento/">Conhecer o Método</Link><Link className="button button-lime" href="/loja/">Explorar a loja <Plus size={16}/></Link></div></div><div className="hero-seal"><img className="seal-star" src={brandIcon} alt="" aria-hidden="true"/><span>MÉTODO<br/>SOULFIT<br/><strong>LIFE.</strong></span></div><div className="hero-bottom"><span>ALIMENTAÇÃO · TREINO · HÁBITOS · PERFORMANCE ESPORTIVA</span><span>Role para descobrir <span className="scroll-line"/></span></div></div></section>
 <div className="ticker" aria-label="Método SoulFit Life. Alimentação, treino e hábitos."><div className="ticker-track">{[0,1,2,3].map((i) => <span key={i} aria-hidden={i>0}>MÉTODO SOULFIT LIFE. <i aria-hidden="true"/> ALIMENTAÇÃO, TREINO E HÁBITOS. <i aria-hidden="true"/></span>)}</div></div>
 <VictorSpotlight/>
 <InteractivePillars eyebrow="VISÃO GLOBAL DO SEU ORGANISMO" heading={<>CORPO FORTE SE CONSTRÓI<br/>EM PILARES INTEGRADOS.</>} subcopy={<>Seu metabolismo é único. Seu processo também deve ser.<br/>Toque ou passe o cursor para explorar cada frente do método.</>} items={homePillars}/>
 <InteractiveCost/>
 <ResultsShowcase/>
 <section className="section featured-section"><div className="container"><div className="section-heading reveal"><div><Eyebrow>CURADORIA FITLIFE</Eyebrow><h2>ESCOLHAS QUE SOMAM.</h2></div><Link className="button button-outline" href="/loja/">Ver todos os produtos <span>{products.length}</span></Link></div><div className="product-grid">{featured.map((p,i) => <ProductCard key={p.slug} product={p} index={i}/>)}</div><div className="catalog-note"><span className="status-dot"/>Monte sua lista na loja e confirme valores, sabores e disponibilidade diretamente com a equipe FitLife.</div></div></section>
 <section className="section container recipe-preview"><div className="recipe-preview-copy reveal"><Eyebrow>O CUIDADO TAMBÉM VAI À MESA</Eyebrow><h2>MAIS SABOR.<br/>MAIS ADESÃO.<br/><span>MAIS VOCÊ.</span></h2><p>Comer bem não precisa ser monótono. Conheça o e-book da FitLife com 7 receitas fit práticas, com quantidades por porção e tabela nutricional para facilitar o seu pós-treino.</p><Link href="/receitas/" className="button button-green">Conhecer o e-book</Link><img className="recipe-strawberries" src="/images/morangos.webp" alt="" loading="lazy"/></div><div className="recipe-preview-photo reveal"><img src="/images/receitas.webp" alt="Inspiração de refeição com aveia e frutas frescas" loading="lazy"/><div className="recipe-number"><strong>07</strong><span>RECEITAS<br/>NO E-BOOK</span></div></div></section>
 <section className="container community-block"><div className="community-strip"><div className="community-mark"><img src="/images/folhas.webp" alt="" loading="lazy"/></div><div><Eyebrow>FITLIFE É MOVIMENTO</Eyebrow><h2>Acompanhe a rotina<br/>no dia a dia.</h2></div><p>Bastidores, nutrição aplicada, treinos, competições e vida real.<br/>Siga a FitLife no Instagram.</p><a className="text-link" href={instagram} target="_blank" rel="noopener noreferrer">@soul.fitlife <Plus size={17}/></a></div><div className="community-mosaic">{communityPhotos.map(img => <a key={img.src} href={instagram} target="_blank" rel="noopener noreferrer" className="community-tile reveal"><img src={img.src} alt={img.alt} loading="lazy" style={{objectPosition:img.pos}}/></a>)}</div></section>
 <ContactCTA/>
 </main>; }
