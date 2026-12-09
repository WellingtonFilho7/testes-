import { useEffect, useRef, useState } from 'react';
import { Card } from '../components/ui';
import { today } from '../core/dates';
import { downloadFile } from '../core/reminders';
import { hasVoice, recognitionSupported, speak, ttsSupported } from '../core/speech';
import { defaultState, getState, replaceState, setActivePack, updateSettings, useAppState } from '../core/store';
import { PACKS } from '../packs';
import { navigate } from '../router';
import { useActive } from './common';
import { Icon } from '../components/Icon';

export function SettingsPage() {
  const s = useAppState();
  const { pack } = useActive();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [voiceOk, setVoiceOk] = useState(hasVoice(pack.language.speechLang));

  useEffect(() => {
    if (!ttsSupported()) return;
    const on = () => setVoiceOk(hasVoice(pack.language.speechLang));
    window.speechSynthesis.addEventListener?.('voiceschanged', on);
    on();
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', on);
  }, [pack]);

  return (
    <div className="page">
      <header className="page-head">
        <h1>Configurações</h1>
      </header>

      <Card title="Idiomas e exames">
        <div className="pack-list">
          {PACKS.map((p) => {
            const configured = !!s.packs[p.id]?.profile;
            const active = p.id === pack.id;
            return (
              <div key={p.id} className={`pack-option ${active ? 'selected' : ''}`}>
                <span className="flag">{p.language.flag}</span>
                <span className="grow">
                  <strong>{p.title}</strong>
                  <span className="muted block">{p.description}</span>
                </span>
                {active ? (
                  <span className="badge">ativo</span>
                ) : configured ? (
                  <button className="btn btn-secondary small" onClick={() => { setActivePack(p.id); navigate('/'); }}>
                    Usar
                  </button>
                ) : (
                  <button className="btn btn-secondary small" onClick={() => { setActivePack(p.id); navigate('/onboarding'); }}>
                    Configurar
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <details>
          <summary>Como adicionar outro idioma ou exame</summary>
          <p className="small">
            O conteúdo fica em “pacotes” independentes do app (<code>src/packs/</code>). Cada pacote define o idioma (direção da escrita, voz, teclado), o exame (seções, tempo por questão, dicas) e a trilha de níveis → unidades com vocabulário, gramática, leitura, escuta, pronúncia, escrita, atividades práticas e questões no estilo da prova. Copie o pacote de exemplo de espanhol, preencha o conteúdo e registre-o em <code>src/packs/index.ts</code>. Lições, flashcards, plano, treinos e simulados são gerados automaticamente.
          </p>
        </details>
      </Card>

      <Card title="Exibição e áudio">
        <label className="toggle">
          <input type="checkbox" checked={s.settings.showTranslit} onChange={(e) => updateSettings({ showTranslit: e.target.checked })} /> Mostrar transliteração
        </label>
        <label className="toggle">
          <input type="checkbox" checked={s.settings.autoplayAudio} onChange={(e) => updateSettings({ autoplayAudio: e.target.checked })} /> Tocar áudio automaticamente
        </label>
        <label className="field">
          Velocidade da voz: {s.settings.speechRate.toFixed(2)}×
          <input type="range" min={0.5} max={1.2} step={0.05} value={s.settings.speechRate} onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })} />
        </label>
        <label className="field inline">
          Tema
          <select value={s.settings.theme} onChange={(e) => updateSettings({ theme: e.target.value as 'system' | 'light' | 'dark' })}>
            <option value="system">Automático (sistema)</option>
            <option value="light">Claro</option>
            <option value="dark">Escuro</option>
          </select>
        </label>
        <div className="info-box small">
          <p>
            <strong>Voz em {pack.language.name}:</strong> {voiceOk ? 'disponível' : 'não encontrada neste dispositivo'}{' '}
            <button className="btn btn-ghost small" onClick={() => speak(pack.language.code === 'he' ? 'שלום, מה שלומך?' : 'Hola, ¿qué tal?', pack.language.speechLang)}>
              <Icon name="speaker" size={18} /> Testar
            </button>
          </p>
          {!voiceOk && <p>Instale a voz do idioma nas configurações de acessibilidade/texto-para-fala do sistema (Android, iOS, Windows e macOS oferecem vozes gratuitas) e recarregue a página.</p>}
          <p>
            <strong>Reconhecimento de fala:</strong> {recognitionSupported() ? 'disponível' : 'indisponível neste navegador (use Chrome/Edge para avaliação automática da pronúncia; a gravação com autoavaliação funciona nos demais).'}
          </p>
        </div>
      </Card>

      <Card title="Seus dados">
        <p className="muted small">Tudo fica salvo apenas neste navegador. Faça backups para não perder o progresso ou para levar para outro dispositivo.</p>
        <div className="row">
          <button className="btn btn-secondary" onClick={() => downloadFile(`backup-estudos-${today()}.json`, JSON.stringify(getState(), null, 2), 'application/json')}>
            Exportar backup
          </button>
          <button className="btn btn-secondary" onClick={() => fileRef.current?.click()}>
            Importar backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const data = JSON.parse(await f.text());
                if (!data || typeof data !== 'object' || !('packs' in data)) throw new Error('formato');
                replaceState(data);
                setMsg('Backup importado com sucesso.');
              } catch {
                setMsg('Arquivo inválido: não foi possível importar.');
              }
              e.target.value = '';
            }}
          />
          <button
            className="btn btn-danger"
            onClick={() => {
              if (confirm('Apagar todo o progresso de todos os idiomas? Esta ação não pode ser desfeita.')) {
                replaceState(defaultState());
                navigate('/onboarding');
              }
            }}
          >
            Apagar tudo
          </button>
        </div>
        {msg && <p className="info-box">{msg}</p>}
      </Card>
    </div>
  );
}
