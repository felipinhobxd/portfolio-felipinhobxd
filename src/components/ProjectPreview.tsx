import { BarChart3, Bell, Check, ChevronRight, Gamepad2, MapPin, MessageSquare, Radio, Send, Volume2 } from 'lucide-react';
import type { PreviewKind } from '../types';
import { useLanguage } from '../i18n';

const chessPieces: Record<number, string> = {
  0: 'r', 1: 'n', 2: 'b', 3: 'q', 4: 'k', 5: 'b', 6: 'n', 7: 'r',
  8: 'p', 9: 'p', 10: 'p', 11: 'p', 12: 'p', 13: 'p', 14: 'p', 15: 'p',
  48: 'P', 49: 'P', 50: 'P', 51: 'P', 52: 'P', 53: 'P', 54: 'P', 55: 'P',
  56: 'R', 57: 'N', 58: 'B', 59: 'Q', 60: 'K', 61: 'B', 62: 'N', 63: 'R',
};

function ChessPreview() {
  return (
    <div className="chess-preview">
      <div className="preview-toolbar"><span><img className="preview-project-logo" src="/projects/move-by-move.svg" alt="" /><span className="status-dot" />STOCKFISH 19</span><BarChart3 size={15} /></div>
      <div className="chess-workspace">
        <div className="chess-board" aria-hidden="true">
          {Array.from({ length: 64 }, (_, index) => (
            <span key={index} className={(Math.floor(index / 8) + index) % 2 ? 'is-dark' : ''} data-piece={chessPieces[index] || undefined} />
          ))}
        </div>
        <div className="evaluation-panel">
          <div className="evaluation-score"><small>EVALUATION</small><strong>+0.42</strong><span>Depth 18</span></div>
          <svg viewBox="0 0 220 84" role="img" aria-label="Gráfico conceitual de avaliação">
            <defs><linearGradient id="evaluation-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B82F6" stopOpacity=".32" /><stop offset="1" stopColor="#3B82F6" stopOpacity="0" /></linearGradient></defs>
            <path className="chart-fill" d="M0 62L20 55L40 58L60 39L80 45L100 30L120 42L140 20L160 29L180 17L200 24L220 12V84H0Z" />
            <path className="chart-line" d="M0 62L20 55L40 58L60 39L80 45L100 30L120 42L140 20L160 29L180 17L200 24L220 12" />
          </svg>
          <div className="move-list"><span>12. <b>Nf3</b><em>Nc6</em></span><span>13. <b>O-O</b><em>Be7</em></span><span>14. <b>Re1</b><em>O-O</em></span></div>
        </div>
      </div>
    </div>
  );
}

function CommunityPreview() {
  return (
    <div className="community-preview">
      <div className="community-map">
        <svg viewBox="0 0 500 250" aria-hidden="true">
          <path d="M-20 180C65 130 70 60 170 75S280 170 370 125 450 35 530 60" />
          <path d="M65-20C100 55 165 80 145 155S85 240 115 280M335-20C320 55 350 80 330 145S285 235 330 280" />
          <path d="M-20 65C90 105 140 10 255 45S390 160 530 175" />
        </svg>
        <span className="map-pin map-pin--one"><MapPin size={17} /></span><span className="map-pin map-pin--two"><MapPin size={15} /></span><span className="map-pin map-pin--three"><MapPin size={14} /></span>
      </div>
      <div className="community-feed">
        <div className="feed-heading"><span className="feed-avatar"><img src="/projects/no-meu-bairro.png" alt="" /></span><div><strong>NoMeuBairro</strong><small>comunidade conectada</small></div><Bell size={15} /></div>
        <div className="feed-item"><span /><div><b /><i /></div><MessageSquare size={13} /></div>
        <div className="feed-item"><span /><div><b /><i /></div><MessageSquare size={13} /></div>
      </div>
    </div>
  );
}

function OverlayPreview() {
  const { language } = useLanguage();
  return (
    <div className="overlay-preview">
      <div className="game-scene" aria-hidden="true"><span className="scene-horizon" /><span className="scene-block scene-block--one" /><span className="scene-block scene-block--two" /><Gamepad2 size={42} strokeWidth={1} /></div>
      <div className="chat-overlay-window">
        <div className="overlay-heading"><img className="preview-project-logo" src="/projects/sindrome-overlay.svg" alt="" /><Radio size={12} /><span>LIVE CHAT</span><i /></div>
        <p><b>viewer_01</b><span>{language === 'pt-BR' ? 'essa jogada foi incrível' : 'that move was amazing'}</span></p>
        <p><b>player_02</b><span>GG!</span></p>
        <p><b>viewer_03</b><span>{language === 'pt-BR' ? 'mais uma partida?' : 'one more game?'}</span></p>
        <div className="overlay-controls"><span>75%</span><Volume2 size={12} /><span>click-through</span></div>
      </div>
    </div>
  );
}

function ControllerPreview() {
  return (
    <div className="controller-preview">
      <div className="target-window"><span className="target-corner target-corner--one" /><span className="target-corner target-corner--two" /><Gamepad2 size={46} strokeWidth={1} /><small>TARGET WINDOW</small><strong>emulator.exe</strong><span className="target-status"><Check size={11} />LOCKED</span></div>
      <div className="command-flow">
        <div className="chat-command"><MessageSquare size={14} /><span><b>chat</b> !up</span><ChevronRight size={13} /></div>
        <div className="queue-line"><span /><i /><span /></div>
        <div className="key-grid" aria-hidden="true"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></div>
        <small>INPUT QUEUE / PROFILE 01</small>
      </div>
    </div>
  );
}

function AuctionPreview() {
  return (
    <div className="auction-preview">
      <div className="auction-lot"><span className="card-frame"><i>01</i><b>LOT</b></span><div><small>AUCTION / LIVE</small><strong>Lote em arremate</strong><span><i />Evento processado</span></div></div>
      <div className="auction-events"><p><Check size={12} /><span>Transação confirmada</span><small>01</small></p><p><Send size={12} /><span>Worker → WhatsApp</span><small>02</small></p><p><BarChart3 size={12} /><span>Entrega monitorada</span><small>03</small></p></div>
    </div>
  );
}

function CharactersPreview() {
  return <div className="characters-preview"><div className="character-stage"><span className="character character--one"><i /><b /></span><span className="character character--two"><i /><b /></span><div className="tts-wave" aria-hidden="true">{Array.from({ length: 15 }, (_, i) => <i key={i} />)}</div></div><div className="character-footer"><span><Radio size={12} />TWITCH</span><span>TTS / OBS</span></div></div>;
}

function WebsitePreview() {
  return <div className="website-preview"><div className="mini-browser"><span /><span /><span /><i /></div><div className="website-canvas"><div><small>WEB / EXPERIMENT</small><b>BUILD<br />THE WEB.</b><span /></div><div className="wireframe-grid"><i /><i /><i /><i /></div></div></div>;
}

function CodePreview({ logic = false }: { logic?: boolean }) {
  return <div className="study-code-preview"><div className="study-code-heading"><span>{logic ? 'algoritmo.alg' : 'estudo.py'}</span><span>{logic ? 'VISUALG' : 'PYTHON'}</span></div><pre>{logic ? 'inicio\n  leia(valor)\n  se valor > 0 entao\n    escreva("ok")\n  fimse\nfimalgoritmo' : 'def resolver(problema):\n    passos = dividir(problema)\n    return testar(passos)\n\n# aprender praticando'}</pre><span className="code-caret" /></div>;
}

export function ProjectPreview({ kind }: { kind: PreviewKind }) {
  return (
    <div className={`project-preview project-preview--${kind}`} aria-hidden="true">
      {kind === 'chess' && <ChessPreview />}
      {kind === 'community' && <CommunityPreview />}
      {kind === 'overlay' && <OverlayPreview />}
      {kind === 'controller' && <ControllerPreview />}
      {kind === 'auction' && <AuctionPreview />}
      {kind === 'characters' && <CharactersPreview />}
      {kind === 'website' && <WebsitePreview />}
      {kind === 'code' && <CodePreview />}
      {kind === 'logic' && <CodePreview logic />}
    </div>
  );
}
