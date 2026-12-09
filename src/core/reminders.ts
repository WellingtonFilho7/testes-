/**
 * Lembretes: notificações do navegador enquanto o app está aberto (ou instalado
 * como PWA) e exportação .ics para o calendário do celular/computador, que
 * dispara alarmes mesmo com o app fechado.
 */
import { today, weekday } from './dates';
import { getState, updateReminders } from './store';

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export async function requestNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!notificationsSupported()) return 'unsupported';
  return Notification.requestPermission();
}

export async function notify(title: string, body: string) {
  if (!notificationsSupported() || Notification.permission !== 'granted') return false;
  try {
    const reg = await navigator.serviceWorker?.getRegistration?.();
    if (reg) await reg.showNotification(title, { body, icon: 'icon.svg', tag: 'lembrete-estudo' });
    else new Notification(title, { body, icon: 'icon.svg', tag: 'lembrete-estudo' });
    return true;
  } catch {
    return false;
  }
}

/**
 * Verifica se algum lembrete deve disparar agora. Retorna a mensagem disparada
 * (para mostrar também dentro do app) ou null.
 */
export function checkReminders(now: Date, goalMet: boolean, message: () => string): string | null {
  const { reminders } = getState();
  if (!reminders.enabled) return null;
  const d = today();
  if (!reminders.days.includes(weekday(d))) return null;
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  for (const t of reminders.times) {
    const key = `${d} ${t}`;
    // dispara no minuto marcado ou até 30 min depois (se o app foi aberto mais tarde)
    if (hhmm >= t && minutesBetween(t, hhmm) <= 30 && (reminders.lastFired ?? '') < key) {
      updateReminders({ lastFired: key });
      if (goalMet) return null;
      const msg = message();
      void notify('Hora de estudar! 📚', msg);
      return msg;
    }
  }
  return null;
}

function minutesBetween(a: string, b: string) {
  const [ah, am] = a.split(':').map(Number);
  const [bh, bm] = b.split(':').map(Number);
  return bh * 60 + bm - (ah * 60 + am);
}

const ICS_DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

/** Gera um arquivo .ics com eventos recorrentes e alarme para cada horário de lembrete. */
export function buildICS(opts: { title: string; description: string; times: string[]; days: number[]; minutes: number; startDate: string; until?: string }): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const date = opts.startDate.replace(/-/g, '');
  const byday = opts.days.map((d) => ICS_DAYS[d]).join(',');
  const until = opts.until ? `;UNTIL=${opts.until.replace(/-/g, '')}T235959` : '';
  const events = opts.times.map((t, i) => {
    const [h, m] = t.split(':').map(Number);
    const endTotal = h * 60 + m + opts.minutes;
    const end = `${String(Math.floor(endTotal / 60) % 24).padStart(2, '0')}${String(endTotal % 60).padStart(2, '0')}00`;
    return [
      'BEGIN:VEVENT',
      `UID:estudo-${date}-${i}-${t.replace(':', '')}@trilha-idiomas`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${date}T${t.replace(':', '')}00`,
      `DTEND:${date}T${end}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${byday}${until}`,
      `SUMMARY:${escapeICS(opts.title)}`,
      `DESCRIPTION:${escapeICS(opts.description)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeICS(opts.title)}`,
      'TRIGGER:-PT0M',
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n');
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trilha Idiomas//PT-BR', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR'].join('\r\n');
}

function escapeICS(s: string) {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadFile(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
