'use client';
import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Eyebrow } from './Common';

const scenes = [
  {
    n: '01',
    label: 'TEMPO',
    title: 'Meses treinando no escuro',
    text: 'Sem alinhar alimentação, treino e recuperação, o esforço diário vira desgaste — passam-se meses na academia e o espelho continua igual.',
    image: '/victor/6F13CB8A-9C9A-4F93-A59D-76E29DBA05EF.jpg',
    pos: '65% 24%',
  },
  {
    n: '02',
    label: 'DINHEIRO',
    title: 'Gasto sem estratégia',
    text: 'Suplementos comprados por impulso, comida que estraga na geladeira e planos genéricos abandonados em poucas semanas.',
    image: '/images/suplementos.webp',
    pos: '70% center',
  },
  {
    n: '03',
    label: 'CONSTÂNCIA',
    title: 'O ciclo de começar e parar',
    text: 'Dietas restritivas geram compulsão, culpa e a frustração silenciosa de prometer recomeçar toda segunda-feira.',
    image: '/victor/IMG_5763.jpg',
    pos: '60% 20%',
  },
  {
    n: '04',
    label: 'ENERGIA',
    title: 'Fadiga e queda de rendimento',
    text: 'Sono raso, cansaço ao acordar e a sensação de que o corpo não acompanha a exigência da sua rotina nem do seu treino.',
    image: '/victor/IMG_5784.jpg',
    pos: '60% 20%',
  },
];

export function InteractiveCost() {
  const [index, setIndex] = useState(0);
  const current = scenes[index];

  return (
    <section className="cost-cinema">
      {/* Background fotográfico em crossfade suave */}
      <div className="cost-cinema-bg" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.image}
            src={current.image}
            alt=""
            style={{ objectPosition: current.pos }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="cost-cinema-scrim" />
      </div>

      <div className="container cost-cinema-inner">
        <div className="cost-cinema-head reveal">
          <Eyebrow>O PREÇO DE TENTAR SOZINHO</Eyebrow>
          <h2>
            INSISTIR NO GENÉRICO
            <br />
            <span>CUSTA CARO.</span>
          </h2>
          <p>
            Dietas copiadas e fichas prontas falham porque ignoram o seu organismo. Passe pelos pontos abaixo e veja o que a falta de método cobra no dia a dia:
          </p>
        </div>

        <div className="cost-cinema-layout">
          {/* Lista editorial interativa sem caixas */}
          <div className="cost-cinema-list" role="tablist" aria-label="Custos de tentar sem método">
            {scenes.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.n}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`cost-row ${active ? 'is-active' : ''}`}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => setIndex(i)}
                >
                  {active && (
                    <motion.span
                      layoutId="costActiveBar"
                      className="cost-row-bar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="cost-row-num">{item.n}</span>
                  <div className="cost-row-text">
                    <span className="cost-row-label">{item.label}</span>
                    <strong>{item.title}</strong>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Destaque dinâmico flutuando sobre a cena */}
          <div className="cost-cinema-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.n}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="cost-detail-tag">
                  {current.n} / {current.label}
                </span>
                <h3>{current.title}</h3>
                <p>{current.text}</p>
              </motion.div>
            </AnimatePresence>

            <Link className="button button-lime" href="/acompanhamento/">
              Trocar o improviso pelo Método <Plus size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
