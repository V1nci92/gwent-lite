# Project: Gwent-like (W3 rules-ish) – GitHub Pages Starter

Below are the repo files. Create these in a new GitHub repository, then enable GitHub Pages (workflow included). This is a clean, modern setup using Vite (vanilla JS) that can later be wrapped with Capacitor for mobile.

---
path: README.md
---
# Gwent-like (Witcher 3 style) – Starter

Minimal browser game scaffold built with **Vite** (vanilla JS). Deployed automatically to **GitHub Pages**.

## Local dev
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
Push to `main`. GitHub Actions builds and publishes to Pages automatically. Set the ** name** in `vite.config.js` `base` (e.g., `/gwent-lite/`).

## Future mobile (Capacitor)
```bash
npm install @capacitor/core @capacitor/cli --save
npx cap init gwent-lite com.example.gwent
npm run build
npx cap add android
npx cap add ios
npx cap copy
```
Open native project in Android Studio / Xcode, set app icons, signing, etc.

---
path: index.html
---
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gwent-like – Starter</title>
    <link rel="stylesheet" href="/style.css" />
  </head>
  <body>
    <header class="top">
      <h1>Gwent-like (Starter)</h1>
      <div class="meta">Best of 3 • Units + Pass • Simple AI</div>
    </header>

    <main class="layout">
      <section class="board">
        <div class="row" id="ai-ranged"><div class="row-head"><span>AI – Ranged</span><span>Score <b id="ai-ranged-score">0</b></span></div><div class="slots" id="ai-ranged-slots"></div></div>
        <div class="row" id="ai-melee"><div class="row-head"><span>AI – Melee</span><span>Score <b id="ai-melee-score">0</b></span></div><div class="slots" id="ai-melee-slots"></div></div>
        <div class="row" id="you-melee"><div class="row-head"><span>You – Melee</span><span>Score <b id="you-melee-score">0</b></span></div><div class="slots" id="you-melee-slots"></div></div>
        <div class="row" id="you-ranged"><div class="row-head"><span>You – Ranged</span><span>Score <b id="you-ranged-score">0</b></span></div><div class="slots" id="you-ranged-slots"></div></div>
      </section>

      <aside class="panel">
        <div class="bar">
          <div class="rounds"><span id="r1" class="dot"></span><span id="r2" class="dot"></span><span id="r3" class="dot"></span></div>
          <div class="badges">Round <b id="roundN">1</b> · Turn <b id="turnLabel">You</b></div>
          <div class="badges">Totals — You <b id="you-total">0</b> : AI <b id="ai-total">0</b></div>
        </div>
        <h2>Your Hand</h2>
        <div id="hand" class="hand"></div>
        <div class="btns">
          <button id="passBtn" class="btn">Pass</button>
          <button id="restartBtn" class="btn">Restart</button>
        </div>
        <h2>Log</h2>
        <div id="log" class="log"></div>
        <div class="muted small">MVP: Units only. Next steps: Siege row, Weather, Scorch, Horns, Factions.</div>
      </aside>
    </main>

    <script type="module" src="/src/main.js"></script>
  </body>
</html>

---
path: style.css
---
:root { --bg:#0b0f14; --panel:#0c1117; --card:#161c23; --line:#1c2632; --ink:#e6edf3; --muted:#9fb0c3; --win:#3fb950; --loss:#f85149; }
*{box-sizing:border-box} body{margin:0;font-family:system-ui,Segoe UI,Inter,Arial;background:linear-gradient(180deg,#0b0f14,#0e131a 40%,#0b0f14);color:var(--ink)}
.top{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid var(--line)}
.meta{color:var(--muted);font-size:12px}
.layout{display:grid;grid-template-columns:1fr 320px;gap:12px;padding:12px;max-width:1200px;margin:0 auto}
.board{border:1px solid var(--line);border-radius:16px;background:var(--panel);overflow:hidden}
.row{padding:10px;border-top:1px dashed var(--line)}
.row:first-child{border-top:none}
.row-head{display:flex;justify-content:space-between;color:var(--muted);font-size:12px;margin-bottom:6px}
.slots{display:flex;flex-wrap:wrap;gap:8px;min-height:72px;padding:8px;background:rgba(255,255,255,0.02);border-radius:10px}
.card{background:var(--card);border:1px solid #293341;border-radius:12px;padding:8px 10px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 2px 0 #0a0f14;transition:transform .08s ease, box-shadow .08s ease}
.card:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.35)}
.p{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:#0e1520;color:#fff;font-weight:800}
.n{font-size:13px}
.pill{font-size:11px;border:1px solid #2b3645;border-radius:999px;padding:2px 6px;color:#b9c7d8}
.panel{border:1px solid var(--line);border-radius:16px;padding:12px;display:grid;gap:10px;height:fit-content;background:var(--panel)}
.bar{display:grid;gap:6px}
.rounds{display:flex;gap:6px}
.dot{width:10px;height:10px;border-radius:50%;border:1px solid #2b3645}
.dot.win{background:var(--win);border-color:var(--win)}
.dot.loss{background:var(--loss);border-color:var(--loss)}
.hand{display:flex;flex-wrap:wrap;gap:8px}
.btns{display:flex;gap:8px}
.btn{cursor:pointer;border:1px solid #29425f;background:#0f1b2a;color:#dbe7f3;padding:10px 12px;border-radius:12px;font-weight:600}
.log{font-size:12px;color:#c6d2e1;background:#0b0f14;border:1px solid var(--line);border-radius:12px;padding:8px;max-height:180px;overflow:auto}
.muted{color:var(--muted)}
.small{font-size:11px}
@media (max-width:980px){.layout{grid-template-columns:1fr}}

---
path: src/main.js
---
import { newMatch, renderAll, state, aiTurn, playCard, passTurn, restartMatch } from './modules/game.js';

// Wire UI
function bindUI(){
  document.getElementById('passBtn').addEventListener('click', ()=>{
    if(state.turn==='you' && !state.you.passed) passTurn('you');
  });
  document.getElementById('restartBtn').addEventListener('click', ()=> restartMatch());
}

// Clicks on hand are delegated (re-render changes nodes)
function delegate(){
  const hand = document.getElementById('hand');
  hand.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-hand-idx]');
    if(!btn) return;
    const idx = Number(btn.getAttribute('data-hand-idx'));
    if(state.turn!=="you" || state.you.passed) return;
    playCard('you', idx);
  });
}

newMatch();
bindUI();
delegate();
renderAll();
if(state.turn==='ai') setTimeout(aiTurn, 500);

---
path: src/modules/game.js
---
// Very small game core – units only, two rows, best-of-3, simple AI.
import { shuffle, deepClone, el } from './utils.js';

const BASE_DECK = [
  { name:"Swordsman", power:4, row:"melee" },
  { name:"Vanguard", power:5, row:"melee" },
  { name:"Shieldmaiden", power:6, row:"melee" },
  { name:"Raider", power:7, row:"melee" },
  { name:"Arbalest", power:3, row:"ranged" },
  { name:"Longbow", power:5, row:"ranged" },
  { name:"Hawkeye", power:6, row:"ranged" },
  { name:"Sentinel", power:8, row:"ranged" },
  // duplicates
  { name:"Swordsman", power:4, row:"melee" },
  { name:"Vanguard", power:5, row:"melee" },
  { name:"Longbow", power:5, row:"ranged" },
  { name:"Raider", power:7, row:"melee" },
  { name:"Hawkeye", power:6, row:"ranged" },
  { name:"Sentinel", power:8, row:"ranged" },
  { name:"Shieldmaiden", power:6, row:"melee" },
  { name:"Arbalest", power:3, row:"ranged" },
];

export const state = {
  round: 1,
  roundWins: { you:0, ai:0 },
  lastRoundWinner: 'draw',
  turn: 'you',
  you: { deck:[], hand:[], melee:[], ranged:[], passed:false },
  ai: { deck:[], hand:[], melee:[], ranged:[], passed:false },
  log: []
};

export function log(msg){ state.log.unshift(msg); renderLog(); }

export function newMatch(){
  state.round = 1; state.roundWins = { you:0, ai:0 }; state.log = [];
  setupRound(true);
}

export function restartMatch(){ newMatch(); }

function setupRound(initial){
  state.you.melee=[]; state.you.ranged=[]; state.ai.melee=[]; state.ai.ranged=[];
  state.you.passed=false; state.ai.passed=false;

  if(initial){
    state.you.deck = shuffle(deepClone(BASE_DECK));
    state.ai.deck = shuffle(deepClone(BASE_DECK));
    state.you.hand = state.you.deck.splice(0,10);
    state.ai.hand = state.ai.deck.splice(0,10);
    state.turn = Math.random()<0.5? 'you':'ai';
    log(`Match start. ${state.turn==='you'?'You':'AI'} take the first turn.`);
  } else {
    state.round++;
    state.you.hand.push(...state.you.deck.splice(0,2));
    state.ai.hand.push(...state.ai.deck.splice(0,2));
    state.turn = state.lastRoundWinner==='you'? 'ai' : 'you';
    if(state.lastRoundWinner==='draw') state.turn='ai';
    log(`Round ${state.round} begins. ${state.turn==='you'?'You':'AI'} to play.`);
  }
  renderAll();
}

export function playCard(player, idx){
  const p = state[player];
  const card = p.hand.splice(idx,1)[0];
  if(!card) return;
  (card.row==='melee'? p.melee : p.ranged).push(card);
  log(`${player==='you'?'You':'AI'} played ${card.name} (${card.power}) to ${card.row}.`);
  endTurn();
}

export function passTurn(player){
  state[player].passed = true;
  log(`${player==='you'?'You':'AI'} passed.`);
  endTurn();
}

export function getBoardTotals(){
  const sum = a=>a.reduce((t,c)=>t+c.power,0);
  const youM=sum(state.you.melee), youR=sum(state.you.ranged);
  const aiM=sum(state.ai.melee), aiR=sum(state.ai.ranged);
  return { youM,youR, aiM,aiR, youTotal:youM+youR, aiTotal:aiM+aiR };
}

function bothPassed(){ return state.you.passed && state.ai.passed; }

function endTurn(){
  renderAll();
  if(bothPassed()){
    const totals = getBoardTotals();
    let winner='draw';
    if(totals.youTotal>totals.aiTotal){ state.roundWins.you++; winner='you'; }
    else if(totals.aiTotal>totals.youTotal){ state.roundWins.ai++; winner='ai'; }
    state.lastRoundWinner = winner;
    log(`${winner==='draw'?'Round draw.': (winner==='you'?'You win the round.':'AI wins the round.')} Score – You ${totals.youTotal} : AI ${totals.aiTotal}`);

    if(state.roundWins.you===2 || state.roundWins.ai===2 || state.round===3){
      const result = state.roundWins.you===state.roundWins.ai ? 'Match Draw' : (state.roundWins.you>state.roundWins.ai? 'You win the match!':'AI wins the match.');
      log(result); renderAll(); return;
    }
    setTimeout(()=>setupRound(false), 800);
    return;
  }
  state.turn = state.turn==='you' ? 'ai' : 'you';
  renderAll();
  if(state.turn==='ai' && !state.ai.passed) setTimeout(aiTurn, 500);
}

export function aiTurn(){
  const { youTotal, aiTotal } = getBoardTotals();
  const ahead = aiTotal - youTotal;
  const h = state.ai.hand;
  if(h.length===0){ passTurn('ai'); return; }
  if(ahead >= 8){ passTurn('ai'); return; }
  const aiRowTotals = { melee: state.ai.melee.reduce((a,c)=>a+c.power,0), ranged: state.ai.ranged.reduce((a,c)=>a+c.power,0) };
  let bestIdx = 0, bestScore = -1;
  h.forEach((c,i)=>{
    const heuristic = c.power - (aiRowTotals[c.row]*0.02);
    if(heuristic>bestScore){ bestScore=heuristic; bestIdx=i; }
  });
  playCard('ai', bestIdx);
}

// --- Rendering
export function renderAll(){ renderBoard(); renderHand(); renderMeta(); renderLog(); }

function renderBoard(){
  const t = getBoardTotals();
  el('ai-ranged-slots').innerHTML = cardRow(state.ai.ranged);
  el('ai-melee-slots').innerHTML = cardRow(state.ai.melee);
  el('you-melee-slots').innerHTML = cardRow(state.you.melee);
  el('you-ranged-slots').innerHTML = cardRow(state.you.ranged);
  el('ai-ranged-score').textContent = t.aiR;
  el('ai-melee-score').textContent = t.aiM;
  el('you-melee-score').textContent = t.youM;
  el('you-ranged-score').textContent = t.youR;
  el('you-total').textContent = t.youTotal;
  el('ai-total').textContent = t.aiTotal;
}

function cardRow(arr){
  return arr.map(c=>`<div class="card"><span class="p">${c.power}</span><span class="n">${c.name}</span><span class="pill">${c.row}</span></div>`).join('');
}

function renderHand(){
  const hand = el('hand');
  hand.innerHTML = state.you.hand.map((c,i)=>`<button class="card" data-hand-idx="${i}" title="Play to ${c.row}"><span class="p">${c.power}</span><span class="n">${c.name}</span><span class="pill">${c.row}</span></button>`).join('');
  document.getElementById('passBtn').disabled = !(state.turn==='you' && !state.you.passed);
}

function renderMeta(){
  el('roundN').textContent = String(state.round);
  el('turnLabel').textContent = state.turn==='you'? 'You' : 'AI';
  ['r1','r2','r3'].forEach(id=> el(id).className='dot');
  for(let i=0;i<state.roundWins.you;i++) el(['r1','r2','r3'][i]).classList.add('win');
  for(let j=0;j<state.roundWins.ai;j++) el(['r1','r2','r3'][state.roundWins.you+j]).classList.add('loss');
}

export function renderLog(){ el('log').innerHTML = state.log.map(l=>`• ${l}`).join('<br>'); }

---
path: src/modules/utils.js
---
export function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]] } return arr; }
export function deepClone(o){ return JSON.parse(JSON.stringify(o)); }
export function el(id){ return document.getElementById(id); }

---
path: package.json
---
{
  "name": "gwent-lite",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --port 4173"
  },
  "devDependencies": {
    "vite": "^5.4.0"
  }
}

---
path: vite.config.js
---
import { defineConfig } from 'vite'

// IMPORTANT: Set `base` to your repository name when deploying to GitHub Pages
// e.g., if repo is https://github.com/yourname/gwent-lite then base = '/gwent-lite/'
export default defineConfig({
  base: '/gwent-lite/',
})

---
path: .github/workflows/deploy.yml
---
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - name: Install
        run: npm ci || npm i
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
