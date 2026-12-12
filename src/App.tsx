import React, { Suspense, lazy, useEffect } from 'react';
import { DualDevProvider, useDualDev } from './context/DualDevContext';
import { CookieConsent } from './components/CookieConsent';
import { AccessGatePage } from './pages/AccessGatePage';

const Navbar = lazy(() => import('./components/Navbar').then((m) => ({ default: m.Navbar })));
const TelemetryWidget = lazy(() =>
  import('./components/TelemetryWidget').then((m) => ({ default: m.TelemetryWidget }))
);
const PrivacyPolicyModal = lazy(() =>
  import('./components/PrivacyPolicyModal').then((m) => ({ default: m.PrivacyPolicyModal }))
);
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AcademiaPage = lazy(() =>
  import('./pages/AcademiaPage').then((m) => ({ default: m.AcademiaPage }))
);
const PlaygroundPage = lazy(() =>
  import('./pages/PlaygroundPage').then((m) => ({ default: m.PlaygroundPage }))
);
const ConquistasPage = lazy(() =>
  import('./pages/ConquistasPage').then((m) => ({ default: m.ConquistasPage }))
);
const SobrePage = lazy(() => import('./pages/SobrePage').then((m) => ({ default: m.SobrePage })));

const PageLoaderFallback: React.FC = () => (
  <div className="flex-1 flex items-center justify-center p-12 text-xs text-slate-400">
    Carregando módulo...
  </div>
);

function AppContent() {
  const { activeTab, userAccess, isPrivacyOpen, setIsPrivacyOpen, setIsCookieModalOpen } = useDualDev();

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'inicio':
        return <HomePage />;
      case 'academia':
        return <AcademiaPage />;
      case 'playground':
        return <PlaygroundPage />;
      case 'conquistas':
        return <ConquistasPage />;
      case 'sobre':
        return <SobrePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="dark min-h-screen flex flex-col bg-[#0b101b] text-slate-100 selection:bg-[#ffbe82]/30 selection:text-white relative overflow-x-hidden">
      {/* Luz ambiente difusa suave em tons pastéis */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-[#ffbe82]/10 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-[#9FD6F2]/10 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[#6fb7db]/8 blur-3xl" />
      </div>

      {!userAccess ? (
        <AccessGatePage />
      ) : (
        <Suspense fallback={<PageLoaderFallback />}>
          <Navbar />
          <main className="relative z-10 flex-1 flex flex-col">
            {renderActiveTab()}
          </main>
          <footer className="relative z-10 border-t border-slate-800/80 bg-[#070c14] py-3.5 px-4 text-[11px] text-slate-400">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
              <span>© 2026 DualDev Academy — Academia Interativa no Navegador</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPrivacyOpen(true)}
                  className="text-[#9FD6F2] hover:text-white hover:underline cursor-pointer transition-colors"
                >
                  Política de Privacidade
                </button>
                <button
                  type="button"
                  onClick={() => setIsCookieModalOpen(true)}
                  className="text-[#ffbe82] hover:text-white hover:underline cursor-pointer transition-colors"
                >
                  Gerenciar Cookies
                </button>
              </div>
            </div>
          </footer>
        </Suspense>
      )}

      {isPrivacyOpen && (
        <Suspense fallback={null}>
          <PrivacyPolicyModal />
        </Suspense>
      )}
      <CookieConsent />
      <Suspense fallback={null}>
        <TelemetryWidget />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <DualDevProvider>
      <AppContent />
    </DualDevProvider>
  );
}
