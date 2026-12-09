/** Síntese de voz (ouvir) e reconhecimento de fala (pronúncia) via Web Speech API. */
import { getState } from './store';

export function ttsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function voiceFor(lang: string): SpeechSynthesisVoice | undefined {
  if (!ttsSupported()) return undefined;
  const prefix = lang.split('-')[0].toLowerCase();
  const voices = window.speechSynthesis.getVoices();
  // "iw" é o código legado do hebraico em alguns navegadores
  const alt = prefix === 'he' ? 'iw' : prefix;
  return (
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix) || v.lang.toLowerCase().startsWith(alt))
  );
}

export function hasVoice(lang: string): boolean {
  return !!voiceFor(lang);
}

export function speak(text: string, lang: string, rate?: number): Promise<void> {
  return new Promise((resolve) => {
    if (!ttsSupported()) return resolve();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    const v = voiceFor(lang);
    if (v) u.voice = v;
    u.rate = rate ?? getState().settings.speechRate;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

/* ---------------- reconhecimento de fala ---------------- */

type RecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function getRecognition(): RecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

export function recognitionSupported(): boolean {
  return !!getRecognition();
}

export interface RecognitionResult {
  alternatives: string[];
}

export function listenOnce(lang: string, timeoutMs = 8000): { promise: Promise<RecognitionResult>; stop: () => void } {
  const Ctor = getRecognition();
  if (!Ctor) return { promise: Promise.reject(new Error('unsupported')), stop: () => {} };
  const rec = new Ctor();
  rec.lang = lang;
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.continuous = false;
  let timer: ReturnType<typeof setTimeout>;
  const promise = new Promise<RecognitionResult>((resolve, reject) => {
    let done = false;
    rec.onresult = (e) => {
      done = true;
      const first = e.results[0];
      const alts: string[] = [];
      for (let i = 0; i < first.length; i++) alts.push(first[i].transcript);
      resolve({ alternatives: alts });
    };
    rec.onerror = (e) => {
      done = true;
      reject(new Error(e.error));
    };
    rec.onend = () => {
      clearTimeout(timer);
      if (!done) reject(new Error('no-speech'));
    };
    rec.start();
    timer = setTimeout(() => rec.stop(), timeoutMs);
  });
  return { promise, stop: () => rec.stop() };
}

/* ---------------- gravação (auto-avaliação) ---------------- */

export function recorderSupported(): boolean {
  return typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia;
}

export async function startRecording(): Promise<{ stop: () => Promise<string> }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => chunks.push(e.data);
  rec.start();
  return {
    stop: () =>
      new Promise<string>((resolve) => {
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })));
        };
        rec.stop();
      }),
  };
}
