/** Ícones de traço desenhados à mão (24×24), herdando a cor do texto. */
import type { Skill } from '../core/types';

const PATHS: Record<string, string> = {
  home: 'M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20',
  path: 'M5 20c0-4 4-4 7-6s7-2 7-6M5 20a1.6 1.6 0 1 0 0-.01M19 8a1.6 1.6 0 1 0 0-.01M12 14a1.4 1.4 0 1 0 0-.01',
  cards: 'M7 4.5h11a1.5 1.5 0 0 1 1.5 1.5v11M4.5 8h11A1.5 1.5 0 0 1 17 9.5v9A1.5 1.5 0 0 1 15.5 20h-11A1.5 1.5 0 0 1 3 18.5v-9A1.5 1.5 0 0 1 4.5 8Z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 12h.01',
  chart: 'M4 20h16M7 16.5V11M12 16.5V6M17 16.5v-8',
  bell: 'M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15l1.5-2ZM10 20.5a2 2 0 0 0 4 0',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7 7 0 0 1-2 1.2L14.8 21h-4l-.3-2.2a7 7 0 0 1-2-1.2l-2 .8-2-3.4 1.7-1.3a7 7 0 0 1 0-2.4L4.5 10l2-3.4 2 .8a7 7 0 0 1 2-1.2L10.8 4h4l.3 2.2a7 7 0 0 1 2 1.2l1.9-.7 2 3.4-1.6 1.2a7 7 0 0 1 0 2.2Z',
  speaker: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5ZM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11',
  slow: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5ZM16 12h4',
  mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3ZM6 11.5a6 6 0 0 0 12 0M12 17.5V21',
  record: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
  stop: 'M7 7h10v10H7z',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  flame: 'M12 21c-4 0-6.5-2.8-6.5-6.3 0-3.7 3-5.6 3.6-9.2 2.3 1.4 3.4 3.6 3.4 5.6 1-.6 1.7-1.8 1.8-3 2.3 1.6 4.2 4 4.2 6.8C18.5 18.4 16 21 12 21Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2',
  calendar: 'M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3Z',
  keyboard: 'M3.5 7h17v10h-17zM7 10.5h.01M10.5 10.5h.01M14 10.5h.01M17.5 10.5h.01M8 14h8',
  play: 'M8 5.5v13l10.5-6.5L8 5.5Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5a7.5 7.5 0 0 1 15 0',
  refresh: 'M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4',
  sun: 'M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5.5M12 7.5h.01',
  // habilidades
  vocabulario: 'M4.5 5.5h6.5a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4.5zM19.5 5.5H13a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h6.5z',
  gramatica: 'M9.5 4.5h5v5h5v5h-5v5h-5v-5h-5v-5h5z',
  leitura: 'M6 3.5h9l3.5 3.5v13.5H6zM15 3.5V7h3.5M9 11h6.5M9 14.5h6.5M9 18h4',
  escrita: 'M14.5 5.5l4 4L8 20H4v-4L14.5 5.5ZM12.5 7.5l4 4',
  audicao: 'M4.5 14v-2a7.5 7.5 0 0 1 15 0v2M4.5 14h3v6h-3zM16.5 14h3v6h-3z',
  pronuncia: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3ZM6 11.5a6 6 0 0 0 12 0M12 17.5V21',
  pratica: 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  exame: 'M7 3.5h10v17H7zM9.5 7.5h5M9.5 11h5M9.5 14.5h2.5M14 16.5l1.2 1.2 2.3-2.7',
};

export function Icon({ name, size = 20, className = '', label }: { name: string; size?: number; className?: string; label?: string }) {
  const d = PATHS[name] ?? PATHS.info;
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={d} />
    </svg>
  );
}

export function SkillIcon({ skill, size = 20 }: { skill: Skill; size?: number }) {
  return <Icon name={skill} size={size} />;
}
