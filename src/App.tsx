import { useCallback, useEffect, useState } from 'react';
import { Toast } from './components/ui';
import { Icon } from './components/Icon';
import { ThemeToggle, useEffectiveTheme } from './components/ThemeToggle';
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
  { path: '', label: 'Hoje', icon: 'home', primary: true },
  { path: 'trilha', label: 'Trilha', icon: 'path', primary: true },
  { path: 'flashcards', label: 'Revisar', icon: 'cards', primary: true },
  { path: 'treino', label: 'Treino', icon: 'target', primary: true },
  { path: 'progresso', label: 'Progresso', icon: 'chart', primary: true },
  { path: 'metas', label: 'Metas e lembretes', icon: 'bell', primary: false },
  { path: 'config', label: 'Ajustes', icon: 'gear', primary: false },
];

export function App() {
  const s = useAppState();
  const route = useRoute();
  const [toast, setToast] = useState<string | null>(null);
  const pack = getPack(s.activePack);
  const ps = pack ? s.packs[pack.id] : undefined;
  const configured = !!ps?.profile;

  const effectiveTheme = useEffectiveTheme();
  useEffect(() => {
    const root = document.documentElement;
    if (s.settings.theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = s.settings.theme;
    // cor da barra do navegador acompanha o tema escolhido
    const color = effectiveTheme === 'dark' ? '#0d1320' : '#f3f5f9';
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', color));
  }, [s.settings.theme, effectiveTheme]);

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
      if (msg) setToast(msg);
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
          <span className="brand">
            <span className="brand-mark" aria-hidden>
              <Icon name="path" size={20} />
            </span>
            Trilha de Idiomas
          </span>
          <ThemeToggle />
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
  const mark = pack!.language.code === 'he' ? 'א' : pack!.language.name[0];

  return (
    <div className={`shell ${focus ? 'focus-mode' : ''}`}>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="mobile-bar">
        <span className="brand">
          <span className="brand-mark target" aria-hidden>
            {mark}
          </span>
          <span>
            {pack!.language.name}
            <span className="muted small"> {pack!.exam.name}</span>
          </span>
        </span>
        <ThemeToggle />
        {NAV.filter((n) => !n.primary).map((n) => (
          <button key={n.path} className={`btn btn-ghost icon-only ${r0 === n.path ? 'active' : ''}`} onClick={() => navigate(`/${n.path}`)} aria-label={n.label} aria-current={r0 === n.path ? 'page' : undefined}>
            <Icon name={n.icon} size={22} />
          </button>
        ))}
      </header>
      <nav className="sidebar" aria-label="Navegação principal">
        <div className="brand">
          <span className="brand-mark target" aria-hidden>
            {mark}
          </span>
          <span>
            <strong>{pack!.language.name}</strong>
            <span className="muted block small">{pack!.exam.name}</span>
          </span>
        </div>
        {NAV.map((n) => {
          const active = r0 === n.path || (n.path === 'trilha' && r0 === 'plano');
          return (
            <button
              key={n.path}
              className={`nav-item ${active ? 'active' : ''} ${n.primary ? '' : 'secondary'}`}
              onClick={() => navigate(`/${n.path}`)}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={n.icon} size={22} />
              <span>{n.label}</span>
            </button>
          );
        })}
        <ThemeToggle withLabel />
      </nav>
      <main id="main" className="main">
        {page}
      </main>
      {toast && <Toast message={toast} onClose={closeToast} />}
    </div>
  );
}
