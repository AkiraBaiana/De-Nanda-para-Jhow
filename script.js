// Música sempre começa a partir do 14s
const musica = document.getElementById('musica');
const botaoMusica = document.getElementById('botaoMusica');

botaoMusica.addEventListener('click', () => {
  if (musica.paused) {
    musica.currentTime = 14; // sempre começa do 14s
    musica.play();
    botaoMusica.innerHTML = 'Parabéns, moço! ❤️';
  } else {
    musica.pause();
    botaoMusica.textContent = 'Clique aqui!';
  }
});

// Mensagens
const mensagensEstrela = [
  "Você é muito importante pra mim!",
  "Obrigada por compartilhar sua vida comigo!",
  "Eu te admiro muito e estou muito orgulhosa de você!",
  "Espero ter a oportunidade de um dia comemorar seu níver pessoalmente",
  "Eu te amo muito, moço!"
];

const botoesEstrelaContainer = document.getElementById('botoesEstrelaContainer');
const baloesTextoContainer = document.getElementById('baloesTextoContainer');
const mensagemFinal = document.getElementById('mensagemFinal');

const botoesEstrela = [];
const botoesClicados = new Set();

// Criar estrelas nas laterais
function criarEstrelas() {
  const largura = Math.min(window.innerWidth, 1366);
  const altura = Math.min(window.innerHeight, 768);

  const espacamentoY = altura / 6;
  const offsetX = 70;

  for (let lado = 0; lado < 2; lado++) {
    for (let i = 0; i < 5; i++) {
      const btn = document.createElement('button');
      btn.classList.add('botaoEstrela');
      btn.textContent = '⭐';
      btn.dataset.index = (lado * 5) + i;

      const x = lado === 0 ? offsetX : largura - offsetX;
      const y = (i + 1) * espacamentoY;

      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;

      botoesEstrelaContainer.appendChild(btn);
      botoesEstrela.push(btn);

      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        if (botoesClicados.has(idx)) return;

        botoesClicados.add(idx);
        btn.classList.add('clicado');

        const balao = document.createElement('div');
        balao.className = 'balaoTexto';
        balao.textContent = mensagensEstrela[idx % mensagensEstrela.length];

        balao.style.left = lado === 0 ? `${x + 40}px` : `${x - 240}px`;
        balao.style.top = `${y - 20}px`;

        baloesTextoContainer.appendChild(balao);

        setTimeout(() => balao.remove(), 6000);

        checarTodosClicados();
      });
    }
  }
}
criarEstrelas();

function checarTodosClicados() {
  if (botoesClicados.size === botoesEstrela.length) {
    ativarExplosaoFinal();
  }
}

// --- ANIMAÇÕES DE CONFETES, CORAÇÕES E TEXTOS ---
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const confettis = [];
const coracoes = [];
const textos = [];

for (let i = 0; i < 100; i++) {
  confettis.push({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height,
    r: Math.random() * 5 + 1.5,
    speedX: Math.random() * 1.5 - 0.7,
    speedY: 1 + Math.random() * 2,
    color: `hsl(${Math.random() * 360}, 80%, 70%)`
  });
}
for (let i = 0; i < 40; i++) {
  coracoes.push({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height,
    size: 8 + Math.random() * 8,
    speedX: Math.random() * 1 - 0.5,
    speedY: 0.8 + Math.random(),
    color: "pink"
  });
}
for (let i = 0; i < 20; i++) {
  textos.push({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height,
    text: "I love you",
    fontSize: 16,
    speedX: Math.random() * 0.5 - 0.25,
    speedY: 0.7 + Math.random(),
    opacity: 0.6
  });
}

function drawHeart(x, y, size, color) {
  ctx.save();
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size/2, y, x - size/2, y + topCurveHeight);
  ctx.bezierCurveTo(x - size/2, y + (size+topCurveHeight)/2, x, y + (size+topCurveHeight)/1.5, x, y + size);
  ctx.bezierCurveTo(x, y + (size+topCurveHeight)/1.5, x + size/2, y + (size+topCurveHeight)/2, x + size/2, y + topCurveHeight);
  ctx.bezierCurveTo(x + size/2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function animar() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettis.forEach(c => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI*2);
    ctx.fill();
    c.x += c.speedX;
    c.y += c.speedY;
    if (c.y > confettiCanvas.height) { c.y = -10; c.x = Math.random()*confettiCanvas.width; }
  });

  coracoes.forEach(h => {
    drawHeart(h.x, h.y, h.size, h.color);
    h.x += h.speedX;
    h.y += h.speedY;
    if (h.y > confettiCanvas.height) { h.y = -20; h.x = Math.random()*confettiCanvas.width; }
  });

  textos.forEach(t => {
    ctx.font = `${t.fontSize}px "Brush Script MT", cursive`;
    ctx.fillStyle = `rgba(255,105,180,${t.opacity})`;
    ctx.fillText(t.text, t.x, t.y);
    t.x += t.speedX;
    t.y += t.speedY;
    if (t.y > confettiCanvas.height) { t.y = -20; t.x = Math.random()*confettiCanvas.width; }
  });

  requestAnimationFrame(animar);
}
animar();

// --- Explosão final tipo fogos ---
const confettisExplosao = [];
function criarExplosao() {
  for (let i = 0; i < 6; i++) {
    const centerX = Math.random() * confettiCanvas.width;
    const centerY = Math.random() * confettiCanvas.height * 0.7;
    for (let j = 0; j < 60; j++) {
      const angle = (Math.PI * 2 / 60) * j;
      const speed = 3 + Math.random() * 4;
      confettisExplosao.push({
        x: centerX,
        y: centerY,
        r: 10,
        color: `hsl(${Math.random() * 360},80%,60%)`,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        gravity: 0.2,
        opacity: 1,
        life: 50 + Math.random() * 30,
      });
    }
  }
}
function animarExplosao() {
  let continuar = false;
  for (let i = confettisExplosao.length - 1; i >= 0; i--) {
    const c = confettisExplosao[i];
    c.x += c.speedX;
    c.y += c.speedY;
    c.speedY += c.gravity;
    c.opacity -= 0.02;
    c.life--;
    if (c.opacity <= 0 || c.life <= 0) {
      confettisExplosao.splice(i, 1);
    } else {
      continuar = true;
      ctx.fillStyle = c.color;
      ctx.globalAlpha = c.opacity;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  if (continuar) {
    requestAnimationFrame(animarExplosao);
  } else {
    mensagemFinal.style.display = 'block';
    setTimeout(() => mensagemFinal.style.display = 'none', 8000);
  }
}
function ativarExplosaoFinal() {
  criarExplosao();
  animarExplosao();
}