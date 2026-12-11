'use client';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Award, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { brandIcon } from './Common';

export function VictorSpotlight() {
  return (
    <section className="victor-stage">
      {/* Camadas atmosféricas de fundo (consultório à esquerda, treino/pódio à direita) */}
      <div className="victor-stage-bg" aria-hidden="true">
        <img src="/victor/ECA5F69D-2305-4251-BD81-23E006883009.jpg" alt="" className="stage-side stage-side-left" loading="lazy" />
        <img src="/victor/IMG_1345.jpeg" alt="" className="stage-side stage-side-right" loading="lazy" />
        <div className="stage-lines" />
        <div className="stage-glow" />
      </div>

      <div className="container victor-stage-inner">
        <div className="victor-stage-visual">
          {/* Badge flutuante esquerdo */}
          <motion.div
            className="stage-float stage-float-left"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.6 },
              x: { duration: 0.6 },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <ShieldCheck size={16} />
            <div>
              <strong>CRN 26150</strong>
              <span>Nutricionista Esportivo &amp; Integrativo</span>
            </div>
          </motion.div>

          {/* Retrato central do criador */}
          <motion.div
            className="stage-portrait-wrap"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/victor/B80F3D01-D7F3-4429-929C-EA9924B4DFA0.jpg"
              alt="Victor Montalvão — Criador do Método SoulFit Life"
              loading="lazy"
            />
          </motion.div>

          {/* Badge flutuante direito */}
          <motion.div
            className="stage-float stage-float-right"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            animate={{ y: [0, 8, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.1 },
              x: { duration: 0.6, delay: 0.1 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <Award size={16} />
            <div>
              <strong>Campeão IBJJF</strong>
              <span>1º Lugar · Salvador Fall Open 2026</span>
            </div>
          </motion.div>
        </div>

        {/* Conteúdo centralizado sobre a fusão inferior */}
        <motion.div
          className="victor-stage-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="stage-pill">
            <img src={brandIcon} alt="" aria-hidden="true" />
            VICTOR MONTALVÃO · CRIADOR DO MÉTODO SOULFIT LIFE
          </span>

          <h2>
            QUEM VIVE O PROCESSO
            <br />
            <span>SABE CONDUZIR O SEU.</span>
          </h2>

          <p>
            Sem fórmulas mágicas nem teoria distante. Ciência no consultório, rotina real de musculação e a disciplina competitiva do tatame reunidas em uma metodologia integral de alimentação, treino e hábitos.
          </p>

          <div className="stage-actions">
            <Link href="/acompanhamento/" className="button button-lime">
              Conhecer o Método SoulFit Life <Plus size={16} />
            </Link>
            <Link href="/victor-montalvao/" className="button button-stage-ghost">
              <Sparkles size={15} /> Ver trajetória completa
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
