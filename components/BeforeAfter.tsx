'use client';
import { useState } from 'react';
import { MoveHorizontal, Plus, Quote } from 'lucide-react';
import { conversation } from '@/lib/catalog';
import { testimonials, transformations, type Transformation } from '@/lib/results';
import { Eyebrow } from './Common';

function CompareSlider({ item }: { item: Transformation }) {
  const [pos, setPos] = useState(50);

  return (
    <article className="ba-card reveal">
      <div className="ba-stage" style={{ '--split': `${pos}%` } as React.CSSProperties}>
        {/* Camada DEPOIS (fundo) */}
        <div className="ba-layer ba-after">
          {item.afterImage ? (
            <img src={item.afterImage} alt={`${item.title} — depois`} loading="lazy" />
          ) : (
            <div className="ba-placeholder ba-placeholder-after">
              <span className="ba-ph-badge">DEPOIS</span>
              <strong>{item.afterLabel}</strong>
              <small>Foto real do resultado</small>
            </div>
          )}
          <span className="ba-pill ba-pill-after">DEPOIS</span>
        </div>

        {/* Camada ANTES (recortada pelo slider) */}
        <div className="ba-layer ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {item.beforeImage ? (
            <img src={item.beforeImage} alt={`${item.title} — antes`} loading="lazy" />
          ) : (
            <div className="ba-placeholder ba-placeholder-before">
              <span className="ba-ph-badge">ANTES</span>
              <strong>{item.beforeLabel}</strong>
              <small>Foto inicial do aluno</small>
            </div>
          )}
          <span className="ba-pill ba-pill-before">ANTES</span>
        </div>

        {/* Divisor e Handle */}
        <div className="ba-divider" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="ba-handle">
            <MoveHorizontal size={16} />
          </span>
        </div>

        {/* Input range transparente por cima para arraste perfeito em desktop, touch e teclado */}
        <input
          type="range"
          min={8}
          max={92}
          value={pos}
          aria-label={`Comparar antes e depois: ${item.title}`}
          className="ba-range"
          onChange={(e) => setPos(Number(e.target.value))}
        />
      </div>

      <div className="ba-meta">
        <span className="ba-tag">{item.tag}</span>
        <h3>{item.title}</h3>
        <span className="ba-period">{item.period}</span>
        <p>{item.summary}</p>
      </div>
    </article>
  );
}

export function ResultsShowcase({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section results-section" id="resultados">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <Eyebrow>EVOLUÇÃO NA PRÁTICA</Eyebrow>
            <h2>
              CONTRA RESULTADOS,
              <br />
              NÃO HÁ ARGUMENTOS.
            </h2>
          </div>
          <p>
            Arraste o comparador para visualizar a progressão de quem trocou
            <br />o improviso pela estratégia do Método SoulFit Life.
          </p>
        </div>

        <div className="ba-grid">
          {transformations.map((item) => (
            <CompareSlider key={item.id} item={item} />
          ))}
        </div>

        {!compact && (
          <div className="testimonials-wrap">
            <div className="testimonials-head reveal">
              <Eyebrow>QUEM JÁ VIVE O MÉTODO</Eyebrow>
              <h3>RELATOS DE CONSTÂNCIA E EVOLUÇÃO.</h3>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((t) => (
                <blockquote key={t.id} className="testimonial-card reveal">
                  <Quote size={20} className="testimonial-icon" aria-hidden="true" />
                  <p>“{t.quote}”</p>
                  <footer>
                    <strong>{t.name}</strong>
                    <span>{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}

        <div className="results-footer reveal">
          <a className="button button-green" href={conversation} target="_blank" rel="noopener noreferrer">
            Quero construir meu resultado <Plus size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
