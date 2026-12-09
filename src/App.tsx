import { useCallback, useEffect, useState } from 'react';
import { Toast } from './components/ui';
import { today } from './core/dates';
import { dueCards } from './core/planActions';
import { checkReminders } from './core/reminders';
import { getState, useAppState } from './core/store';
import { getPack } from './packs';
import { Dashboard } from './pages/Dashboard';
import { FlashcardsPage } from './pages/Flashcards';
import { GoalsPage } from './pages/Goals';
import { LessonPage } from './pages/LessonPage';
import { Onboarding } from './pages/Onboarding';
import { PathPage, PlanPage } from './pages/Path';
import { PracticePage } from './pages/Practice';
import { ProgressPage } from './pages/Progress';
import { SettingsPage } from './pages/Settings';
import { navigate, useRoute } from './router';

const NAV = [
  { path: '', label: 'Hoje', icon: '🏠' },
  { path: 'trilha', label: 'Trilha', icon: '🗺️' },
  { path: 'flashcards', label: 'Flashcards', icon: '🃏' },
  { path: 'treino', label: 'Treino', icon: '🎯' },
  { path: 'progresso', label: 'Progresso', icon: '📈' },
  { path: 'metas', label: 'Metas', icon: '🔔' },
  { path: 'config', label: 'Ajustes', icon: '⚙️' },
];

export function App() {
  const s = useAppState();
  const route = useRoute();
  const [toast, setToast] = useState<string | null>(null);
  const pack = getPack(s.activePack);
  const ps = pack ? s.packs[pack.id] : undefined;
  const configured = !!ps?.profile;

  useEffect(() => {
    const root = document.documentElement;
    if (s.settings.theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = s.settings.theme;
  }, [s.settings.theme]);

  useEffect(() => {
    if (pack) document.documentElement.lang = 'pt-BR';
  }, [pack]);

  // verificação periódica dos lembretes enquanto o app está aberto
  useEffect(() => {
    const tick = () => {
      const st = getState();
      const p = getPack(st.activePack);
      const pstate = p ? st.packs[p.id] : undefined;
      if (!p || !pstate?.profile) return;
      const xp = pstate.log[today()]?.xp ?? 0;
      const due = dueCards(pstate);
      const msg = checkReminders(new Date(), xp >= pstate.profile.dailyXpGoal, () =>
        `Faltam ${Math.max(0, pstate.profile!.dailyXpGoal - xp)} XP para a meta de hoje${due.due.length ? ` e há ${due.due.length} flashcards para revisar` : ''}.`,
      );
      if (msg) setToast(`🔔 ${msg}`);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const closeToast = useCallback(() => setToast(null), []);

  if (!configured || route[0] === 'onboarding') {
    return (
      <div className="shell shell-onboarding">
        <header className="topbar">
          <span className="brand">📚 Trilha de Idiomas</span>
        </header>
        <main id="main">
          <Onboarding />
        </main>
      </div>
    );
  }

  const r0 = route[0] ?? '';
  let page: React.ReactNode;
  switch (r0) {
    case '':
      page = <Dashboard />;
      break;
    case 'trilha':
      page = <PathPage />;
      break;
    case 'plano':
      page = <PlanPage />;
      break;
    case 'licao':
      page = <LessonPage id={route[1]} key={route[1]} />;
      break;
    case 'flashcards':
      page = <FlashcardsPage />;
      break;
    case 'treino':
      page = <PracticePage mode={route[1]} />;
      break;
    case 'progresso':
      page = <ProgressPage />;
      break;
    case 'metas':
      page = <GoalsPage />;
      break;
    case 'config':
      page = <SettingsPage />;
      break;
    default:
      page = <Dashboard />;
  }

  const focus = r0 === 'licao';

  return (
    <div className={`shell ${focus ? 'focus-mode' : ''}`}>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <nav className="sidebar" aria-label="Navegação principal">
        <div className="brand">
          <span>{pack!.language.flag}</span>
          <span>
            <strong>{pack!.language.name}</strong>
            <span className="muted block small">{pack!.exam.name}</span>
          </span>
        </div>
        {NAV.map((n) => (
          <button
            key={n.path}
            className={`nav-item ${r0 === n.path || (n.path === 'trilha' && r0 === 'plano') ? 'active' : ''}`}
            onClick={() => navigate(`/${n.path}`)}
            aria-current={r0 === n.path ? 'page' : undefined}
          >
            <span aria-hidden>{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
      </nav>
      <main id="main" className="main">
        {page}
      </main>
      {toast && <Toast message={toast} onClose={closeToast} />}
    </div>
  );
}
