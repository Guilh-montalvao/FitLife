'use client';
import { useState } from 'react';
import { ArrowLeft, Check, Copy, RotateCcw } from 'lucide-react';
import { getContactUrl, whatsappNumber } from '@/lib/catalog';
import { Eyebrow } from './Common';
import { Instagram } from './InstagramIcon';

type StepDef = {
  key: 'goal' | 'level' | 'blocker';
  eyebrow: string;
  question: string;
  options: string[];
};

const quizSteps: StepDef[] = [
  {
    key: 'goal',
    eyebrow: 'PERGUNTA 01 DE 03',
    question: 'Qual é o seu principal objetivo hoje?',
    options: [
      'Emagrecer e reduzir gordura corporal',
      'Ganhar massa muscular e definição',
      'Elevar performance esportiva e rendimento',
      'Mais energia, sono e hábitos sustentáveis',
    ],
  },
  {
    key: 'level',
    eyebrow: 'PERGUNTA 02 DE 03',
    question: 'Como está sua rotina de treinos atualmente?',
    options: [
      'Ainda não estou treinando',
      'Estou voltando depois de um tempo parado',
      'Treino há menos de 1 ano',
      'Já treino há mais de 1 ano com regularidade',
    ],
  },
  {
    key: 'blocker',
    eyebrow: 'PERGUNTA 03 DE 03',
    question: 'O que mais trava sua evolução hoje?',
    options: [
      'Não consigo manter a dieta no fim de semana',
      'Treino pesado, mas estagnei nos resultados',
      'Rotina corrida e falta de praticidade',
      'Começo empolgado e paro em poucas semanas',
    ],
  },
];

export function QuickDiagnostic() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const done = step >= quizSteps.length;
  const current = quizSteps[step];
  const progress = Math.min(100, Math.round((step / quizSteps.length) * 100));

  const selectOption = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.key]: value }));
    setStep((s) => s + 1);
    setCopied(false);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setCopied(false);
  };

  const summaryMessage = `Olá, equipe FitLife! Fiz o diagnóstico rápido no site e quero conhecer o Método SoulFit Life:\n\n• Objetivo: ${answers.goal ?? ''}\n• Rotina de treino: ${answers.level ?? ''}\n• Principal trava hoje: ${answers.blocker ?? ''}\n\nGostaria de entender como funciona o acompanhamento e os planos disponíveis.`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const contactHref = getContactUrl(summaryMessage);
  const hasWhatsapp = Boolean(whatsappNumber);

  return (
    <section className="section diagnostic-section" id="diagnostico">
      <div className="container diagnostic-shell reveal">
        <div className="diagnostic-intro">
          <Eyebrow>DIAGNÓSTICO RÁPIDO</Eyebrow>
          <h2>
            QUAL É O PRÓXIMO
            <br />
            PASSO PARA O
            <br />
            <span>SEU MOMENTO?</span>
          </h2>
          <p>
            Responda 3 perguntas rápidas para mapear seu objetivo e enviar seu perfil pronto para a equipe FitLife — sem compromisso e com direcionamento real.
          </p>
          <div className="diagnostic-progress">
            <div className="diagnostic-progress-bar">
              <span style={{ width: `${done ? 100 : Math.max(18, progress)}%` }} />
            </div>
            <small>{done ? 'Diagnóstico pronto' : `Etapa ${step + 1} de ${quizSteps.length}`}</small>
          </div>
        </div>

        <div className="diagnostic-card">
          {!done ? (
            <>
              <span className="diagnostic-step-label">{current.eyebrow}</span>
              <h3>{current.question}</h3>
              <div className="diagnostic-options">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`diagnostic-option ${answers[current.key] === opt ? 'is-selected' : ''}`}
                    onClick={() => selectOption(opt)}
                  >
                    <span>{opt}</span>
                    <span className="diagnostic-dot" aria-hidden="true" />
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button type="button" className="diagnostic-back" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  <ArrowLeft size={14} /> Voltar pergunta
                </button>
              )}
            </>
          ) : (
            <div className="diagnostic-result">
              <span className="diagnostic-step-label">SEU RESUMO ESTÁ PRONTO</span>
              <h3>Perfil mapeado para o Método SoulFit Life.</h3>
              <ul className="diagnostic-summary">
                <li>
                  <span>Objetivo</span>
                  <strong>{answers.goal}</strong>
                </li>
                <li>
                  <span>Rotina de treino</span>
                  <strong>{answers.level}</strong>
                </li>
                <li>
                  <span>Principal trava</span>
                  <strong>{answers.blocker}</strong>
                </li>
              </ul>
              <div className="diagnostic-actions">
                {!hasWhatsapp && (
                  <button type="button" className="button button-lime full-width" onClick={copySummary}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Resumo copiado!' : 'Copiar meu diagnóstico'}
                  </button>
                )}
                <a className="button button-cream full-width" href={contactHref} target="_blank" rel="noopener noreferrer">
                  {!hasWhatsapp && <Instagram size={16} />}
                  {hasWhatsapp ? 'Enviar diagnóstico no WhatsApp' : 'Enviar no Instagram da FitLife'}
                </a>
                <button type="button" className="diagnostic-back" onClick={reset}>
                  <RotateCcw size={14} /> Refazer diagnóstico
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
