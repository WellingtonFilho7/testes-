import { useSyncExternalStore } from 'react';
import { updateSettings, useAppState } from '../core/store';
import { Icon } from './Icon';

const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : undefined;
const subscribe = (cb: () => void) => {
  mq?.addEventListener('change', cb);
  return () => mq?.removeEventListener('change', cb);
};

/** Tema efetivo (resolve "automático" pelo sistema). */
export function useEffectiveTheme(): 'light' | 'dark' {
  const { settings } = useAppState();
  const systemDark = useSyncExternalStore(subscribe, () => !!mq?.matches, () => false);
  return settings.theme === 'system' ? (systemDark ? 'dark' : 'light') : settings.theme;
}

/** Botão sol/lua: alterna entre claro e escuro. */
export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const theme = useEffectiveTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? 'Usar tema escuro' : 'Usar tema claro';
  return (
    <button
      type="button"
      className={withLabel ? 'nav-item secondary theme-toggle' : 'btn btn-ghost icon-only theme-toggle'}
      onClick={() => updateSettings({ theme: next })}
      aria-label={label}
      title={label}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={22} />
      {withLabel && <span>{next === 'dark' ? 'Tema escuro' : 'Tema claro'}</span>}
    </button>
  );
}
