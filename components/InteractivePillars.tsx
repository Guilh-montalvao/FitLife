'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow } from './Common';

export type PillarPanel = {
  n: string;
  tag: string;
  title: string;
  text: string;
  image: string;
  pos?: string;
  href?: string;
  ctaLabel?: string;
};

export function InteractivePillars({
  eyebrow,
  heading,
  subcopy,
  items,
  dark = false,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  subcopy: React.ReactNode;
  items: PillarPanel[];
  dark?: boolean;
}) {
  const [active, setActive] = useState(0);

  return (
    <section className={`section panels-section ${dark ? 'is-dark' : ''}`}>
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2>{heading}</h2>
          </div>
          <p>{subcopy}</p>
        </div>

        <div className="expand-panels" role="tablist" aria-label={eyebrow}>
          {items.map((item, idx) => {
            const isActive = idx === active;
            return (
              <div
                key={item.n}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                className={`expand-panel ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(idx);
                  }
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{ objectPosition: item.pos ?? '50% 35%' }}
                />
                <div className="expand-scrim" aria-hidden="true" />

                <div className="expand-top">
                  <span className="expand-num">{item.n}</span>
                  <span className="expand-tag">{item.tag}</span>
                </div>

                <div className="expand-body">
                  <h3>{item.title}</h3>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="expand-details"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{item.text}</p>
                        {item.href && (
                          <a
                            className="expand-cta"
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {item.ctaLabel ?? 'Saiba mais'} <ArrowUpRight size={15} />
                          </a>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
