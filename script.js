// Leyenda del mapa:
// 0 = Camino libre | 1 = Bloque Green Hill | 2 = Anillo Dorado | 3 = Esmeralda del Caos (Meta)
const levels = [
    // Zona 1: Green Hill (Escalera sencilla)
    {
        start: { r: 1, c: 1 },
        rows: [
            "11111111",
            "10021111",
            "11000111",
            "11110211",
            "11110001",
            "11111101",
            "11111131",
            "11111111"
        ]
    },
    // Zona 2: Chemical Plant (Giros en todas direcciones)
    {
        start: { r: 6, c: 1 },
        rows: [
            "11111111",
            "10020031",
            "10111111",
            "10002011",
            "11111011",
            "10000011",
            "10111111",
            "11111111"
        ]
    },
    // Zona 3: Sky Sanctuary (Laberinto completo)
    {
        start: { r: 1, c: 1 },
        rows: [
            "11111111",
            "10100201",
            "10101101",
            "10001001",
            "11101011",
            "12000011",
            "10111031",
            "11111111"
        ]
    }
];

let currentLevelIdx = 0;
let gridData = [];
let playerPos = { r: 1, c: 1 };
let rings = 0;
let steps = 0;
let isModalOpen = false;

const mazeGridEl = document.getElementById('maze-grid');
const levelDisplay = document.getElementById('level-display');
const ringsDisplay = document.getElementById('rings-display');
const stepsDisplay = document.getElementById('steps-display');
const feedbackMsg = document.getElementById('feedback-msg');
const restartBtn = document.getElementById('restart-btn');
const levelModal = document.getElementById('level-modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const nextLevelBtn = document.getElementById('next-level-btn');

function loadLevel(idx) {
    currentLevelIdx = idx;
    const level = levels[idx];
    gridData = level.rows.map(rowStr => rowStr.split('').map(Number));
    playerPos = { ...level.start };
    steps = 0;
    isModalOpen = false;

    levelDisplay.textContent = currentLevelIdx + 1;
    stepsDisplay.textContent = steps;
    ringsDisplay.textContent = rings;
    levelModal.classList.add('hidden');
    feedbackMsg.textContent = "¡Corre con Sonic hasta la Esmeralda! 💎";

    renderMaze();
}

function renderMaze() {
    mazeGridEl.innerHTML = '';

    for (let r = 0; r < gridData.length; r++) {
        for (let c = 0; c < gridData[r].length; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            const val = gridData[r][c];

            if (val === 1) {
                cell.classList.add('cell-wall');
                cell.textContent = "🌴";
            } else {
                cell.classList.add('cell-path');
                if (r === playerPos.r && c === playerPos.c) {
                    const sonic = document.createElement('div');
                    sonic.className = 'sonic-token';
                    sonic.textContent = "🦔";
                    cell.appendChild(sonic);
                } else if (val === 2) {
                    cell.textContent = "💍";
                } else if (val === 3) {
                    cell.textContent = "💎";
                }
            }

            mazeGridEl.appendChild(cell);
        }
    }
}

function movePlayer(direction) {
    if (isModalOpen) return;

    let dr = 0;
    let dc = 0;
    let dirName = "";

    if (direction === "up") { dr = -1; dirName = "ARRIBA ⬆️"; }
    if (direction === "down") { dr = 1; dirName = "ABAJO ⬇️"; }
    if (direction === "left") { dc = -1; dirName = "IZQUIERDA ⬅️"; }
    if (direction === "right") { dc = 1; dirName = "DERECHA ➡️"; }

    const newR = playerPos.r + dr;
    const newC = playerPos.c + dc;

    if (gridData[newR] && gridData[newR][newC] !== undefined && gridData[newR][newC] !== 1) {
        playerPos.r = newR;
        playerPos.c = newC;
        steps++;
        stepsDisplay.textContent = steps;
        feedbackMsg.textContent = `¡Sonic corrió hacia ${dirName}!`;

        if (gridData[newR][newC] === 2) {
            gridData[newR][newC] = 0;
            rings++;
            ringsDisplay.textContent = rings;
            feedbackMsg.textContent = "💍 ¡Agarraste un anillo dorado!";
        }

        renderMaze();

        if (gridData[newR][newC] === 3) {
            handleLevelWin();
        }
    } else {
        feedbackMsg.textContent = "🌴 ¡Hay una pared! Prueba otra flecha.";
    }
}

function handleLevelWin() {
    isModalOpen = true;
    setTimeout(() => {
        if (currentLevelIdx < levels.length - 1) {
            modalTitle.textContent = `¡Zona ${currentLevelIdx + 1} Completada!`;
            modalText.textContent = "¡Súper rápido! Vamos a la siguiente zona.";
            nextLevelBtn.textContent = "Siguiente Zona ➔";
        } else {
            modalTitle.textContent = "🏆 ¡Lo lograste, Sonic! 🏆";
            modalText.textContent = `¡Completaste todas las zonas con ${rings} anillos!`;
            nextLevelBtn.textContent = "🔄 Jugar desde la Zona 1";
        }
        levelModal.classList.remove('hidden');
    }, 300);
}

window.addEventListener('keydown', (e) => {
    const validKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    if (!validKeys.includes(e.key)) return;

    e.preventDefault();

    const keyBtn = document.getElementById(`key-${e.key}`);
    if (keyBtn) {
        keyBtn.classList.add('active-key');
        setTimeout(() => keyBtn.classList.remove('active-key'), 160);
    }

    if (e.key === "ArrowUp") movePlayer("up");
    if (e.key === "ArrowDown") movePlayer("down");
    if (e.key === "ArrowLeft") movePlayer("left");
    if (e.key === "ArrowRight") movePlayer("right");
});

document.querySelectorAll('.key-cap').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.add('active-key');
        setTimeout(() => btn.classList.remove('active-key'), 160);
        movePlayer(btn.dataset.dir);
    });
});

nextLevelBtn.addEventListener('click', () => {
    if (currentLevelIdx < levels.length - 1) {
        loadLevel(currentLevelIdx + 1);
    } else {
        rings = 0;
        loadLevel(0);
    }
});

restartBtn.addEventListener('click', () => {
    loadLevel(currentLevelIdx);
});

loadLevel(0);
