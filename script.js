/* ============================================================
   PARTICLES — canvas-based twinkling stars
   ============================================================ */
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let stars    = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initStars() {
  stars = Array.from({ length: 90 }, () => ({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 1.4 + 0.3,
    alpha: Math.random(),
    speed: Math.random() * 0.008 + 0.003,
    dir:   Math.random() > 0.5 ? 1 : -1
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    s.alpha += s.speed * s.dir;
    if (s.alpha >= 1 || s.alpha <= 0) s.dir *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 220, 210, ${s.alpha * 0.7})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas();
initStars();
drawStars();
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

/* ============================================================
   SECTION TRANSITIONS
   ============================================================ */
function nextSection(id) {
  document.querySelectorAll('.section').forEach(s => {
    s.classList.add('hidden');
    s.classList.remove('active');
  });
  const target = document.getElementById(id);
  target.classList.remove('hidden');
  setTimeout(() => target.classList.add('active'), 10);
}

/* ============================================================
   PASSWORD
   ============================================================ */
function checkPassword() {
  const val = document.getElementById('password').value.toLowerCase().trim();
  const err = document.getElementById('errorMsg');
  if (val === 'habeeblahi') {
    err.textContent = '';
    nextSection('main');
    startHearts();
  } else {
    err.textContent = 'Hmm, try again 😊';
    const input = document.getElementById('password');
    input.style.animation = 'none';
    input.offsetHeight;
    input.style.animation = 'shake 0.4s ease';
  }
}

const shakeStyle = document.createElement('style');
shakeStyle.textContent = `@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-8px); }
  40%      { transform: translateX(8px); }
  60%      { transform: translateX(-6px); }
  80%      { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);

/* ============================================================
   MESSAGES
   ============================================================ */
const messages = [
  "I just want you to know… you are truly special to me.",
  "The way you make me smile, laugh, feel different emotions... it doesnt go unnoticed",
  "You've made ordinary moments feel like something worth remembering.",
  "On the days I needed it most, your presence alone made things better.",
  "I don't say it enough, but I'm so grateful you're in my life.",
  "Not because of the big things — but all the small ones you don't even know you do.",
  "You deserve every good thing coming your way. Every single one.",
  "And I mean that with my whole heart. ❤️"
];

let msgIndex = 0;

function buildDots() {
  const container = document.getElementById('dots');
  container.innerHTML = '';
  messages.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.id = `dot-${i}`;
    container.appendChild(d);
  });
}

function updateDots(i) {
  document.querySelectorAll('.dot').forEach((d, idx) => {
    d.classList.toggle('active', idx < i);
  });
}

function nextMessage() {
  const textEl = document.getElementById('messageText');
  const btn    = document.getElementById('nextBtn');

  if (msgIndex < messages.length) {
    textEl.style.transition = 'opacity 0.35s ease';
    textEl.style.opacity = '0';

    setTimeout(() => {
      textEl.textContent = messages[msgIndex];
      textEl.style.opacity = '1';
      msgIndex++;
      updateDots(msgIndex);
      if (msgIndex >= messages.length) {
        btn.textContent = 'See our moments →';
      }
    }, 380);
  } else {
    nextSection('gallery');
  }
}

document.getElementById('messages').addEventListener('transitionend', function handler(e) {
  if (e.propertyName === 'opacity' && !this.classList.contains('hidden')) {
    buildDots();
    const textEl = document.getElementById('messageText');
    textEl.style.opacity = '0';
    setTimeout(() => {
      textEl.textContent = messages[0];
      textEl.style.opacity = '1';
      msgIndex = 1;
      updateDots(1);
    }, 400);
    this.removeEventListener('transitionend', handler);
  }
});

/* ============================================================
   FLOATING HEARTS
   ============================================================ */
const heartGlyphs = ['❤️', '🩷', '💕', '💗', '💖', '✨', '🌸', '💝'];

function spawnHeart() {
  const el = document.createElement('div');
  el.className = 'heart-particle';
  el.textContent = heartGlyphs[Math.floor(Math.random() * heartGlyphs.length)];

  const size     = Math.random() * 14 + 12;
  const startX   = Math.random() * window.innerWidth;
  const duration = Math.random() * 5 + 5;
  const travel   = -(Math.random() * 400 + 250) + 'px';
  const rot      = (Math.random() * 30 - 15) + 'deg';

  el.style.cssText = `
    left: ${startX}px;
    bottom: -30px;
    font-size: ${size}px;
    animation-duration: ${duration}s;
    --travel: ${travel};
    --rot: ${rot};
  `;

  document.body.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

function startHearts() {
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnHeart, i * 120);
  }
  setInterval(spawnHeart, 600);
}