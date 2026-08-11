// ==========================================
// 1. KNIGHTS TRAVAILS BFS ALGORITHM
// ==========================================

const KNIGHT_MOVES = [
  [2, 1], [2, -1],
  [-2, 1], [-2, -1],
  [1, 2], [1, -2],
  [-1, 2], [-1, -2]
];

function isValidMove([x, y]) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

function knightMovesBFS(start, end) {
  if (start[0] === end[0] && start[1] === end[1]) return [start];

  const queue = [[start]];
  const visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const currentPath = queue.shift();
    const [cx, cy] = currentPath[currentPath.length - 1];

    for (const [dx, dy] of KNIGHT_MOVES) {
      const nextPos = [cx + dx, cy + dy];

      if (isValidMove(nextPos)) {
        const key = nextPos.toString();

        if (nextPos[0] === end[0] && nextPos[1] === end[1]) {
          return [...currentPath, nextPos];
        }

        if (!visited.has(key)) {
          visited.add(key);
          queue.push([...currentPath, nextPos]);
        }
      }
    }
  }
  return [];
}

// ==========================================
// 2. UI & BOARD STATE MANAGEMENT
// ==========================================

let startPos = [0, 0];
let targetPos = [7, 7];
let selectMode = 'start'; // 'start' atau 'target'
let isAnimating = false;

function initBoard() {
  const boardEl = document.getElementById('chessboard');
  boardEl.innerHTML = `
    <div id="knight-sprite" class="absolute w-[12.5%] h-[12.5%] flex items-center justify-center text-3xl sm:text-4xl text-cyan-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-all duration-500 ease-in-out pointer-events-none z-30 opacity-0">
      ♞
    </div>
  `;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const square = document.createElement('div');
      const isLight = (r + c) % 2 === 0;

      square.className = `square ${isLight ? 'square-light' : 'square-dark'} flex items-center justify-center text-[10px] font-mono text-slate-600/40`;
      square.dataset.row = r;
      square.dataset.col = c;
      square.onclick = () => handleSquareClick(r, c);

      boardEl.appendChild(square);
    }
  }

  updateBoardHighlights();
  calculateAndDisplayPath();
}

function setSelectMode(mode) {
  selectMode = mode;
  document.getElementById('btn-mode-start').className = `mode-btn ${mode === 'start' ? 'active-start' : ''}`;
  document.getElementById('btn-mode-target').className = `mode-btn ${mode === 'target' ? 'active-target' : ''}`;
}

function handleSquareClick(r, c) {
  if (isAnimating) return;

  if (selectMode === 'start') {
    startPos = [r, c];
    logMessage(`Start position set to [${r}, ${c}]`, 'info');
  } else {
    targetPos = [r, c];
    logMessage(`Target position set to [${r}, ${c}]`, 'info');
  }

  updateBoardHighlights();
  calculateAndDisplayPath();
}

function updateBoardHighlights() {
  document.querySelectorAll('.square').forEach((sq) => {
    const r = parseInt(sq.dataset.row, 10);
    const c = parseInt(sq.dataset.col, 10);

    sq.classList.remove('is-start', 'is-target', 'is-path');
    sq.innerHTML = '';

    if (r === startPos[0] && c === startPos[1]) {
      sq.classList.add('is-start');
      sq.innerHTML = '<span class="text-emerald-400 font-bold text-xs">S</span>';
    } else if (r === targetPos[0] && c === targetPos[1]) {
      sq.classList.add('is-target');
      sq.innerHTML = '<span class="text-rose-400 font-bold text-xs">T</span>';
    }
  });

  document.getElementById('metric-start').innerText = `[${startPos}]`;
  document.getElementById('metric-target').innerText = `[${targetPos}]`;
}

function calculateAndDisplayPath() {
  const path = knightMovesBFS(startPos, targetPos);
  const moves = path.length - 1;

  document.getElementById('metric-moves').innerText = moves;

  const pathStepsEl = document.getElementById('path-steps');
  pathStepsEl.innerHTML = '';

  path.forEach((pos, idx) => {
    const stepEl = document.createElement('div');
    stepEl.className = 'flex items-center justify-between bg-slate-950 p-2 px-3 rounded-lg border border-slate-800 text-xs font-mono';
    
    let label = `Step ${idx}`;
    let badgeClass = 'text-cyan-400';
    if (idx === 0) { label = 'Start'; badgeClass = 'text-emerald-400 font-bold'; }
    if (idx === path.length - 1) { label = 'Target'; badgeClass = 'text-rose-400 font-bold'; }

    stepEl.innerHTML = `
      <span class="text-slate-400">${label}</span>
      <span class="${badgeClass}">[${pos[0]}, ${pos[1]}]</span>
    `;
    pathStepsEl.appendChild(stepEl);
  });
}

// ==========================================
// 3. ANIMATION LOGIC
// ==========================================

async function runVisualization() {
  if (isAnimating) return;

  const path = knightMovesBFS(startPos, targetPos);
  if (path.length === 0) return;

  isAnimating = true;
  document.getElementById('btn-animate').disabled = true;

  logMessage(`Starting knight animation (${path.length - 1} moves)...`, 'info');

  const sprite = document.getElementById('knight-sprite');
  sprite.style.opacity = '1';

  // Highlight all path squares
  path.forEach(([r, c]) => {
    const sq = document.querySelector(`.square[data-row="${r}"][data-col="${c}"]`);
    if (sq && !sq.classList.contains('is-start') && !sq.classList.contains('is-target')) {
      sq.classList.add('is-path');
    }
  });

  // Jump Step-by-Step
  for (let i = 0; i < path.length; i++) {
    const [r, c] = path[i];

    // Move sprite coordinates using CSS % translate
    sprite.style.top = `${r * 12.5}%`;
    sprite.style.left = `${c * 12.5}%`;

    logMessage(`Jumped to step ${i}: [${r}, ${c}]`, 'success');
    await new Promise((resolve) => setTimeout(resolve, 600));
  }

  logMessage(`Target reached in ${path.length - 1} moves!`, 'success');

  setTimeout(() => {
    sprite.style.opacity = '0';
    isAnimating = false;
    document.getElementById('btn-animate').disabled = false;
  }, 1000);
}

function handleRandomize() {
  if (isAnimating) return;
  startPos = [Math.floor(Math.random() * 8), Math.floor(Math.random() * 8)];
  do {
    targetPos = [Math.floor(Math.random() * 8), Math.floor(Math.random() * 8)];
  } while (targetPos[0] === startPos[0] && targetPos[1] === startPos[1]);

  logMessage(`Randomized: Start [${startPos}] -> Target [${targetPos}]`, 'info');
  updateBoardHighlights();
  calculateAndDisplayPath();
}

function logMessage(msg, type = 'info') {
  const logs = document.getElementById('logs');
  const time = new Date().toLocaleTimeString();
  const color = type === 'success' ? 'text-emerald-400' : 'text-slate-300';
  logs.innerHTML += `<div class="${color}">[${time}] ${msg}</div>`;
  logs.scrollTop = logs.scrollHeight;
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  initBoard();
});