'use client';
import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * Oculta o Header/Footer institucionais em rotas focadas:
 * - /links/ (Linktree para bio do Instagram)
 * - /metodo/ (Landing Page de tráfego pago sem links de fuga)
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isStandalone = path?.startsWith('/links') || path?.startsWith('/metodo');

  if (isStandalone) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
