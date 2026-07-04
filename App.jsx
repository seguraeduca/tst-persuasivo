import { useEffect, useMemo, useState } from 'react';
import { MOD1, MOD2, MOD3 } from './conteudo1.js';
import { MOD4, MOD5, MOD6, MOD7, QUIZ } from './conteudo2.js';

const MODS = [MOD1, MOD2, MOD3, MOD4, MOD5, MOD6, MOD7];

// ---------- persistência ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* quota */ } };

// ============================================================
// MAPAS MENTAIS (SVG)
// ============================================================
const C = { verde: '#1e7a52', escuro: '#14453d', amarelo: '#e7a614', tinta: '#1b1d1b', cinza: '#75786f', creme: '#f4f2ec', vermelho: '#bf3a2b' };

function No({ x, y, w, h, fill, stroke, tit, sub, tc = '#fff', sc = '#d7e8dd', r = 8, fs = 13 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke || 'none'} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 4)} textAnchor="middle" fontSize={fs} fontWeight="700" fill={tc} fontFamily="IBM Plex Sans, sans-serif">{tit}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize="10.5" fill={sc} fontFamily="IBM Plex Sans, sans-serif">{sub}</text>}
    </g>
  );
}
const Lin = ({ x1, y1, x2, y2, dash }) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b9b5a6" strokeWidth="1.5" strokeDasharray={dash ? '4 4' : 'none'} />;

function MapaIdiomas() {
  const ramo = (x, y, cor, tit, sub, frase) => (
    <g>
      <rect x={x} y={y} width={150} height={46} rx={8} fill={cor} />
      <text x={x + 75} y={y + 19} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="IBM Plex Sans, sans-serif">{tit}</text>
      <text x={x + 75} y={y + 34} textAnchor="middle" fontSize="9.5" fill="#e6efe8" fontFamily="IBM Plex Sans, sans-serif">{sub}</text>
      <rect x={x - 5} y={y + 54} width={160} height={30} rx={6} fill="#fff" stroke="#e3e0d5" strokeWidth="1.5" />
      <text x={x + 75} y={y + 73} textAnchor="middle" fontSize="9.5" fill={C.tinta} fontFamily="IBM Plex Sans, sans-serif">{frase}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 700 240" role="img" aria-label="Mapa mental: os quatro idiomas da operação">
      <No x={265} y={8} w={170} h={44} fill={C.tinta} tit="A MESMA VERDADE" sub="quatro traduções" />
      <Lin x1={350} y1={52} x2={95} y2={96} /><Lin x1={350} y1={52} x2={266} y2={96} />
      <Lin x1={350} y1={52} x2={437} y2={96} /><Lin x1={350} y1={52} x2={608} y2={96} />
      {ramo(20, 96, C.verde, 'TRABALHADOR', 'voltar inteiro', '"o dedo do Fulano"')}
      {ramo(191, 96, C.escuro, 'ENCARREGADO', 'prazo e equipe', '"para a frente por 3 dias"')}
      {ramo(362, 96, C.amarelo, 'GESTOR', 'custo e risco', '"passivo de R$ 400 mil"')}
      {ramo(533, 96, C.vermelho, 'JURÍDICO / RH', 'prova e prazo', 'por escrito, sempre')}
      <text x={350} y={225} textAnchor="middle" fontSize="10.5" fill={C.cinza} fontFamily="IBM Plex Sans, sans-serif">Antes de falar, responda: o que ESSA pessoa ganha ou deixa de perder se me ouvir?</text>
    </svg>
  );
}

function MapaVenda() {
  const steps = [
    ['O fato', 'risco + evidência'],
    ['Custo de não agir', 'a conta em reais'],
    ['Opções A / B / C', 'com preço e payback'],
    ['Recomendação', 'uma, e silêncio'],
    ['Decisão registrada', 'e-mail no mesmo dia']
  ];
  return (
    <svg viewBox="0 0 700 150" role="img" aria-label="Fluxo da reunião de venda de segurança para o gestor">
      {steps.map((s2, i) => {
        const x = 14 + i * 138;
        const dest = i === 1 || i === 4;
        return (
          <g key={i}>
            <No x={x} y={34} w={124} h={52} fill={dest ? C.amarelo : C.verde} tit={s2[0]} sub={s2[1]} tc={dest ? C.tinta : '#fff'} sc={dest ? '#6b4e07' : '#d7e8dd'} fs={11.5} />
            {i < steps.length - 1 && <path d={`M ${x + 124} 60 l 12 0`} stroke="#b9b5a6" strokeWidth="2" markerEnd="url(#arr2)" />}
          </g>
        );
      })}
      <defs><marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#b9b5a6" /></marker></defs>
      <text x={350} y={122} textAnchor="middle" fontSize="10.5" fill={C.cinza} fontFamily="IBM Plex Sans, sans-serif">Em amarelo: onde a reunião se ganha (o enquadramento do custo) e onde ela se consolida (o registro)</text>
    </svg>
  );
}

const MAPAS = { 'mapa-idiomas': MapaIdiomas, 'mapa-venda': MapaVenda };

// ============================================================
// COMPONENTES INTERATIVOS
// ============================================================
function Checklist({ b }) {
  const key = `hb_${b.id}`;
  const [marks, setMarks] = useState(() => load(key, {}));
  useEffect(() => save(key, marks), [marks, key]);
  const done = b.items.filter((_, i) => marks[i]).length;
  return (
    <div className="icheck">
      <div className="icheck-head"><span>✓ {b.tit}</span><span className="prog">{done}/{b.items.length}</span></div>
      {b.items.map((it, i) => (
        <label key={i} className={marks[i] ? 'done' : ''}>
          <input type="checkbox" checked={!!marks[i]} onChange={() => setMarks({ ...marks, [i]: !marks[i] })} />
          {it}
        </label>
      ))}
    </div>
  );
}

function Modelo({ b }) {
  const [ok, setOk] = useState(false);
  function copiar() {
    navigator.clipboard?.writeText(b.txt).then(() => { setOk(true); setTimeout(() => setOk(false), 1800); });
  }
  return (
    <div className="modelo">
      <div className="modelo-head"><span className="t">📋 Modelo · {b.tit}</span><button onClick={copiar}>{ok ? 'Copiado ✓' : 'Copiar'}</button></div>
      <pre>{b.txt}</pre>
    </div>
  );
}

function Quiz() {
  const key = 'hb_quiz';
  const [resp, setResp] = useState(() => load(key, {}));
  useEffect(() => save(key, resp), [resp]);
  const respondidas = Object.keys(resp).length;
  const acertos = QUIZ.filter((q, i) => resp[i] === q.c).length;
  return (
    <div className="quiz">
      {QUIZ.map((q, i) => (
        <div className="qcard" key={i}>
          <div className="qn">QUESTÃO {String(i + 1).padStart(2, '0')}</div>
          <div className="qq">{q.q}</div>
          {q.ops.map((op, j) => {
            let cls = 'qopt';
            if (resp[i] !== undefined) {
              if (j === q.c) cls += ' certa';
              else if (j === resp[i]) cls += ' errada';
            }
            return <button key={j} className={cls} disabled={resp[i] !== undefined} onClick={() => setResp({ ...resp, [i]: j })}>{String.fromCharCode(65 + j)}) {op}</button>;
          })}
          {resp[i] !== undefined && <div className="qexp"><b>{resp[i] === q.c ? '✓ Certo. ' : '✕ Não é essa. '}</b>{q.exp}</div>}
        </div>
      ))}
      {respondidas === QUIZ.length && (
        <div className="qscore">
          <div className="n">{acertos}/{QUIZ.length}</div>
          <div>{acertos === QUIZ.length ? 'Gabaritou, repertório de técnico persuasivo completo.' : acertos >= 8 ? 'Muito bom. Revise as que errou e refaça.' : 'Volte aos módulos das questões erradas e refaça o quiz.'}</div>
          <button style={{ marginTop: 10, background: 'var(--amarelo)', border: 'none', borderRadius: 7, padding: '9px 16px', fontWeight: 700 }} onClick={() => setResp({})}>Refazer quiz</button>
        </div>
      )}
    </div>
  );
}

// ============================================================
// RENDERIZADOR DE BLOCOS
// ============================================================
function Bloco({ b }) {
  switch (b.t) {
    case 'h': return <div className="sec"><div className="eyebrow">{b.eyebrow}</div><h3 className="display">{b.tit}</h3></div>;
    case 'p': return <p>{b.txt}</p>;
    case 'box': {
      const tags = { campo: '▸ No campo', legal: '§ Base legal', erro: '✕ Erro comum', licao: 'A lição', atencao: 'Atenção' };
      return <div className={`box box-${b.kind}`}><b className="tag">{b.tit || tags[b.kind]}</b>{b.txt}</div>;
    }
    case 'steps': return (
      <div className="steps">{b.items.map((s, i) => (
        <div className="step" key={i}><div className={`n ${b.amarelo ? 'amarelo' : ''}`}>{String(i + 1).padStart(2, '0')}</div><div><div className="tit">{s.tit}</div><div className="txt">{s.txt}</div></div></div>
      ))}</div>
    );
    case 'table': return (
      <table className="tabl"><thead><tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table>
    );
    case 'xlist': return <div className="xlist">{b.items.map((it, i) => <div className="it" key={i}><span className="mk">✕</span><span><b>{it.tit}</b> {it.txt}</span></div>)}</div>;
    case 'oklist': return <div className="oklist">{b.items.map((it, i) => <div className="it" key={i}><span className="mk">✓</span><span><b>{it.tit}.</b> {it.txt}</span></div>)}</div>;
    case 'caso': return <><div className="caso">{b.txt}</div><div className="box box-licao"><b className="tag">A lição</b>{b.licao}</div></>;
    case 'check': return <Checklist b={b} />;
    case 'modelo': return <Modelo b={b} />;
    case 'quiz': return <Quiz />;
    case 'mapa': { const M = MAPAS[b.id]; return M ? <div className="mapa"><M /></div> : null; }
    case 'ficha': return (
      <div className="ficha"><div className="eyebrow">Ficha-resumo</div><h3 className="display">O que levar deste módulo</h3>
        {b.itens.map((it, i) => <div className="it" key={i}><span className="n">{String(i + 1).padStart(2, '0')}</span><span><b>{it.tit}</b> {it.txt}</span></div>)}</div>
    );
    default: return null;
  }
}

// ============================================================
// APP
// ============================================================
export default function App() {
  const [tela, setTela] = useState('capa');
  const idx = useMemo(() => MODS.findIndex(m => m.id === tela), [tela]);
  const mod = idx >= 0 ? MODS[idx] : null;

  useEffect(() => { window.scrollTo(0, 0); }, [tela]);

  if (tela === 'capa') return (
    <div className="capa">
      <div className="capa-in">
        <div className="brand">Segura · Educa</div>
        <h1 className="display">O Técnico<br /><span className="hl">Persuasivo</span></h1>
        <div className="sub">Comunicação e influência para fazer equipe, liderança e diretoria <mark>levarem a segurança a sério.</mark></div>
        <div className="autor">Julio Santos · Técnico de Segurança do Trabalho · Ed. 01/2026</div>
        <br /><button onClick={() => setTela('m1')}>Abrir o handbook →</button>
      </div>
    </div>
  );

  return (
    <div className="app">
      <aside className="side">
        <div className="side-head">
          <div className="brand">Segura · Educa</div>
          <h1 className="display">O Técnico<br /><span>Persuasivo</span></h1>
        </div>
        <nav className="side-nav">
          <button onClick={() => setTela('capa')}>⌂ Capa</button>
          {MODS.map(m => (
            <button key={m.id} className={m.id === tela ? 'on' : ''} onClick={() => setTela(m.id)}>
              <span className="num">{m.num}</span>{m.nome}
            </button>
          ))}
        </nav>
        <div className="side-foot">Técnicas de comunicação com base em evidência, aplicadas ao SST. Influência ética: verdade, interesse do outro e transparência.</div>
      </aside>

      <main className="main">
        <div className="mob-top">
          <select value={tela} onChange={e => setTela(e.target.value)}>
            <option value="capa">⌂ Capa</option>
            {MODS.map(m => <option key={m.id} value={m.id}>{m.num}, {m.nome}</option>)}
          </select>
        </div>

        {mod && (
          <div className="page">
            <div className="mod-hero">
              <div className="big-num">{mod.num}</div>
              <h2 className="display">{mod.nome}</h2>
              <p className="lede">{mod.lede}</p>
              <div className="rule" />
            </div>
            {mod.blocos.map((b, i) => <Bloco b={b} key={i} />)}
            <div className="pager">
              {idx > 0 && <button onClick={() => setTela(MODS[idx - 1].id)}>← {MODS[idx - 1].num} · {MODS[idx - 1].nome}</button>}
              {idx < MODS.length - 1 && <button className="next" onClick={() => setTela(MODS[idx + 1].id)}>{MODS[idx + 1].num} · {MODS[idx + 1].nome} →</button>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
