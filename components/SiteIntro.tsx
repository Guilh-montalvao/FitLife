'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';

const logoWhite = encodeURI('/images/Logotipo FitLife branco com folha verde-1.png');

export function SiteIntro() {
  const path = usePathname();
  const isLinksPage = path?.startsWith('/links');
  const [visible, setVisible] = useState(!isLinksPage);

  useEffect(() => {
    if (isLinksPage) {
      setVisible(false);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = prev;
    }, 1150);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prev;
    };
  }, [isLinksPage]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="site-intro"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="site-intro-lines" />
          <motion.div
            className="site-intro-center"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={logoWhite} alt="FitLife" width={200} height={105} />
            <div className="site-intro-bar">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
            <span className="site-intro-caption">MÉTODO SOULFIT LIFE</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
