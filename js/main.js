/* ============================================================
   BIRTHDAY WEBSITE — MAIN JS
   ============================================================ */

'use strict';

/* ── Photo array: ganti path sesuai foto kamu ─────────────────
   Letakkan foto di folder images/, lalu ubah nama di sini.
   Jika foto belum ada, placeholder warna akan ditampilkan.
   ──────────────────────────────────────────────────────────── */
const photos = [
  { src: 'images/foto1.jpg'},
  { src: 'images/foto2.jpg'},
  { src: 'images/foto3.jpg'},
  { src: 'images/foto4.jpg'},
  { src: 'images/foto5.jpg'},
  { src: 'images/foto6.jpg'},
];

/* ── Emoji untuk placeholder jika foto tidak ada ─────────────── */
const placeholderEmojis = ['🌸','💕','✨','🎀','💖','🌷','🌼','💗'];

/* ── State ────────────────────────────────────────────────────── */
let currentSection = 'section-bubble';
let musicPlaying   = false;

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initMusic();
  initSection1();
  initSection2();
  initSection3();
  initGallery();
  initEnding();
  initGlobalParticles();
});

/* ============================================================
   LOADING SCREEN
   ============================================================ */
function initLoading() {
  const loading = document.getElementById('loading-screen');
  // Simulate loading for 2.2s
  setTimeout(() => {
    loading.classList.add('fade-out');
    setTimeout(() => loading.remove(), 900);
  }, 2200);
}

/* ============================================================
   MUSIC
   ============================================================ */
function initMusic() {
  const btn   = document.getElementById('music-btn');
  const icon  = document.getElementById('music-icon');
  const audio = document.getElementById('bg-music');

  // Attempt autoplay
  const tryAutoplay = () => {
    if (audio.src) {
      audio.play().then(() => {
        musicPlaying = true;
        icon.textContent = '♫';
        btn.classList.add('playing');
      }).catch(() => {});
    }
  };

  btn.addEventListener('click', () => {
    if (musicPlaying) {
  audio.pause();
  musicPlaying = false;
  icon.textContent = '♪';
  btn.classList.remove('playing');
} else {
  audio.play().catch(() => {});
  musicPlaying = true;
  icon.textContent = '♫';
  btn.classList.add('playing');
}
    if (musicPlaying) {
      audio.pause();
      musicPlaying = false;
      icon.textContent = '♪';
      btn.classList.remove('playing');
    } else {
      audio.play().catch(() => {});
      musicPlaying = true;
      icon.textContent = '♫';
      btn.classList.add('playing');
    }
  });

  // Try after first interaction
  document.addEventListener('click', tryAutoplay, { once: true });
  document.addEventListener('touchstart', tryAutoplay, { once: true });
}

/* ============================================================
   SECTION TRANSITION
   ============================================================ */
function transitionTo(targetId, delay = 0) {
  setTimeout(() => {
    const current = document.getElementById(currentSection);
    const target  = document.getElementById(targetId);

    if (!target) return;

    // Fade out current
    current.style.opacity = '0';
    current.style.transform = 'scale(0.95)';
    current.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      current.classList.remove('active-section');
      current.classList.add('hidden-section');
      current.style.opacity = '';
      current.style.transform = '';
      current.style.transition = '';
    }, 800);

    // Fade in target
    target.classList.remove('hidden-section');
    target.classList.add('entering-section');
    target.style.opacity = '1';
    target.style.transform = 'scale(1)';
    target.style.pointerEvents = 'all';
    target.style.zIndex = '5';

    setTimeout(() => {
      target.classList.remove('entering-section');
      target.classList.add('active-section');
    }, 1000);

    currentSection = targetId;
  }, delay);
}

/* ============================================================
   SECTION 1 — BUBBLE
   ============================================================ */
function initSection1() {
  createSmallBubbles();
  createSparklesBg();

  const mainBubble = document.getElementById('main-bubble');
  mainBubble.addEventListener('click', () => {
    mainBubble.style.pointerEvents = 'none';
    burstBubble();
  });
  mainBubble.addEventListener('touchend', (e) => {
    e.preventDefault();
    mainBubble.style.pointerEvents = 'none';
    burstBubble();
  });
}

function createSmallBubbles() {
  const container = document.getElementById('small-bubbles');
  const count = window.innerWidth < 500 ? 14 : 22;

  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'small-bubble';
    const size = rand(8, 40);
    b.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${rand(0, 100)}%;
      bottom: ${rand(-10, 20)}%;
      --drift: ${rand(-40, 40)}px;
      animation-duration: ${rand(6, 16)}s;
      animation-delay: ${rand(0, 8)}s;
    `;
    container.appendChild(b);
  }
}

function createSparklesBg() {
  const container = document.getElementById('sparkles-bg');
  const count = window.innerWidth < 500 ? 16 : 28;

  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle-dot';
    const size = rand(2, 5);
    s.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${rand(0, 100)}%;
      top: ${rand(0, 100)}%;
      animation-duration: ${rand(1.5, 4)}s;
      animation-delay: ${rand(0, 4)}s;
    `;
    container.appendChild(s);
  }
}

function burstBubble() {
  const outer  = document.querySelector('.bubble-outer');
  const burst  = document.getElementById('burst-container');
  const center = outer.getBoundingClientRect();
  const cx = center.width / 2;
  const cy = center.height / 2;

  // Animate bubble scale up then vanish
  outer.style.transition = 'transform 0.15s ease, opacity 0.3s ease';
  outer.style.transform  = 'scale(1.2)';
  setTimeout(() => {
    outer.style.opacity   = '0';
    outer.style.transform = 'scale(0)';
  }, 150);

  // Create water droplets
  for (let i = 0; i < 28; i++) {
    const drop = document.createElement('div');
    drop.className = 'burst-drop';
    const angle = (i / 28) * Math.PI * 2;
    const dist  = rand(60, 180);
    const size  = rand(4, 14);
    const dur   = rand(0.5, 1.2) + 's';
    drop.style.cssText = `
      left: ${cx}px; top: ${cy}px;
      width: ${size}px; height: ${size}px;
      --tx: ${Math.cos(angle) * dist}px;
      --ty: ${Math.sin(angle) * dist}px;
      --dur: ${dur};
    `;
    burst.appendChild(drop);
    setTimeout(() => drop.remove(), 1300);
  }

  // Ripple ring
  const ripple = document.createElement('div');
  ripple.style.cssText = `
    position: absolute;
    width: 10px; height: 10px;
    left: ${cx}px; top: ${cy}px;
    transform: translate(-50%, -50%);
    border: 3px solid rgba(180,230,255,0.8);
    border-radius: 50%;
    animation: rippleOut 0.8s ease-out forwards;
    pointer-events: none;
  `;
  const style = document.createElement('style');
  style.textContent = `@keyframes rippleOut {
    to { width: 300px; height: 300px; opacity: 0; border-color: transparent; }
  }`;
  document.head.appendChild(style);
  burst.appendChild(ripple);
  setTimeout(() => { ripple.remove(); style.remove(); }, 900);

  // Transition to section 2
  transitionTo('section-cloud', 800);
  setTimeout(initCloudSection, 1200);
}

/* ============================================================
   SECTION 2 — CLOUD
   ============================================================ */
function initSection2() {
  // Placeholders — fully set up when entering
}

function initCloudSection() {
  createCloudStars();
  createCloudSparkles();

  const cloudWrapper = document.getElementById('main-cloud');
  cloudWrapper.style.pointerEvents = 'all';

  const handler = () => {
    cloudWrapper.removeEventListener('click', handler);
    cloudWrapper.removeEventListener('touchend', touchHandler);
    cloudWrapper.style.pointerEvents = 'none';
    dissolveCloud();
  };
  const touchHandler = (e) => { e.preventDefault(); handler(); };

  cloudWrapper.addEventListener('click', handler);
  cloudWrapper.addEventListener('touchend', touchHandler);
}

function createCloudStars() {
  const container = document.getElementById('cloud-stars');
  if (container.children.length > 0) return;
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('div');
    s.className = 'cloud-star';
    const size = rand(2, 5);
    s.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${rand(0,100)}%; top: ${rand(0,70)}%;
      animation-duration: ${rand(1.5,4)}s;
      animation-delay: ${rand(0,4)}s;
    `;
    container.appendChild(s);
  }
}

function createCloudSparkles() {
  const container = document.getElementById('cloud-sparkles-el');
  if (container.children.length > 0) return;
  const sparks = ['✦','✧','⋆','✩','★'];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('div');
    s.className = 'cloud-sparkle-item';
    s.textContent = sparks[i % sparks.length];
    s.style.cssText = `
      left: ${rand(0,100)}%; top: ${rand(0,100)}%;
      animation-duration: ${rand(1.5,3.5)}s;
      animation-delay: ${rand(0,3)}s;
      font-size: ${rand(10,18)}px;
    `;
    container.appendChild(s);
  }
}

function dissolveCloud() {
  const cloudMain = document.querySelector('.cloud-main');
  const container = document.getElementById('dissolve-container');
  const rect = cloudMain.getBoundingClientRect();
  const wrapRect = document.getElementById('main-cloud').getBoundingClientRect();
  const cx = rect.left - wrapRect.left + rect.width / 2;
  const cy = rect.top - wrapRect.top + rect.height / 2;

  // Create dissolve particles
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('div');
    p.className = 'dissolve-particle';
    const sx = cx + rand(-rect.width/2, rect.width/2);
    const sy = cy + rand(-rect.height/2, rect.height/2);
    const size = rand(5, 25);
    const dur = rand(0.8, 2) + 's';
    const hue = Math.random() > 0.5 ?
      `rgba(${rand(230,255)}, ${rand(180,220)}, ${rand(200,240)}, 0.8)` :
      `rgba(${rand(150,200)}, ${rand(210,240)}, ${rand(230,255)}, 0.8)`;

    p.style.cssText = `
      left: ${sx}px; top: ${sy}px;
      width: ${size}px; height: ${size}px;
      background: ${hue};
      --sx: 0px; --sy: 0px;
      --tx: ${rand(-150, 150)}px;
      --ty: ${rand(-200, -50)}px;
      --dur: ${dur};
    `;
    container.appendChild(p);
    setTimeout(() => p.remove(), 2100);
  }

  // Fade out cloud
  cloudMain.style.transition = 'opacity 1s ease, transform 1s ease';
  cloudMain.style.opacity = '0';
  cloudMain.style.transform = 'scale(1.15) translateY(-20px)';

  document.querySelector('.cloud-hint').style.opacity = '0';

  transitionTo('section-balloon', 900);
  setTimeout(initBalloonSection, 1400);
}

/* ============================================================
   SECTION 3 — BALLOON
   ============================================================ */
function initSection3() {
  // Placeholders
}

function initBalloonSection() {
  createBgBalloons();

  const balloonWrapper = document.getElementById('main-balloon');
  const handler = () => {
    balloonWrapper.removeEventListener('click', handler);
    balloonWrapper.removeEventListener('touchend', touchHandler);
    balloonWrapper.style.pointerEvents = 'none';
    popBalloon();
  };
  const touchHandler = (e) => { e.preventDefault(); handler(); };

  balloonWrapper.addEventListener('click', handler);
  balloonWrapper.addEventListener('touchend', touchHandler);
}

function createBgBalloons() {
  const container = document.getElementById('bg-balloons');
  if (container.children.length > 0) return;
  const colors = [
    ['#ffd6e7','#ffb3ce'], ['#b8e8ff','#7ecef4'],
    ['#ffd3aa','#ffb87a'], ['#ffe0ec','#ffb3c6'],
    ['#c8f0ff','#99d9f0'],
  ];
  for (let i = 0; i < 8; i++) {
    const b = document.createElement('div');
    b.className = 'bg-balloon';
    const [c1, c2] = colors[i % colors.length];
    const size = rand(30, 60);
    b.style.cssText = `
      width: ${size}px; height: ${size * 1.2}px;
      left: ${rand(0, 100)}%;
      background: radial-gradient(circle at 35% 30%, ${c1}, ${c2});
      --drift: ${rand(-40, 40)}px;
      animation-duration: ${rand(12, 22)}s;
      animation-delay: ${rand(0, 10)}s;
    `;
    container.appendChild(b);
  }
}

function popBalloon() {
  const balloon = document.getElementById('balloon-main-el');
  const container = document.getElementById('confetti-container');
  const rect = balloon.getBoundingClientRect();
  const wrapRect = document.getElementById('main-balloon').getBoundingClientRect();
  const cx = rect.left - wrapRect.left + rect.width / 2;
  const cy = rect.top - wrapRect.top + rect.height / 2;

  // Balloon pop animation
  balloon.style.transition = 'transform 0.1s, opacity 0.4s';
  balloon.style.transform = 'scale(1.15)';
  setTimeout(() => {
    balloon.style.transform = 'scale(0)';
    balloon.style.opacity = '0';
  }, 120);

  // Confetti pieces
  const colors = ['#ff85a1','#ffb3ce','#7ecef4','#b8e8ff','#ffd700','#ffe680','#c8f0ff','#ffd3e8'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    const size = rand(5, 12);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dur = rand(0.8, 1.8) + 's';
    const angle = Math.random() * Math.PI * 2;
    const dist = rand(80, 250);
    c.style.cssText = `
      left: ${cx}px; top: ${cy}px;
      width: ${size}px; height: ${rand(4,10)}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      --sx: 0px; --sy: 0px;
      --tx: ${Math.cos(angle)*dist}px;
      --ty: ${Math.sin(angle)*dist + rand(50,150)}px;
      --rot: ${rand(-360,360)}deg;
      --dur: ${dur};
    `;
    container.appendChild(c);
    setTimeout(() => c.remove(), 2000);
  }

  // Flying hearts
  const heartEmojis = ['💕','💗','💖','💝','❤️','🩷','💞'];
  for (let i = 0; i < 20; i++) {
    const h = document.createElement('div');
    h.className = 'mini-heart';
    const angle = Math.random() * Math.PI * 2;
    const dist = rand(60, 200);
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.cssText = `
      left: ${cx}px; top: ${cy}px;
      --size: ${rand(12,24)}px;
      --tx: ${Math.cos(angle)*dist}px;
      --ty: ${Math.sin(angle)*dist - rand(30,120)}px;
      --dur: ${rand(0.8,1.6)}s;
    `;
    container.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }

  document.querySelector('.balloon-hint').style.opacity = '0';

  transitionTo('section-gallery', 900);
  setTimeout(initGallerySection, 1400);
}

/* ============================================================
   SECTION 4 — GALLERY
   ============================================================ */
function initGallery() {
  // Placeholder
}

function initGallerySection() {
  createGallerySparkles();
  renderPhotos();
  setupGalleryContinue();
}

function createGallerySparkles() {
  const container = document.getElementById('gallery-sparkles');
  if (container.children.length > 0) return;
  for (let i = 0; i < 20; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle-dot';
    const size = rand(2,5);
    s.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${rand(0,100)}%; top: ${rand(0,100)}%;
      animation-duration: ${rand(1.5,4)}s;
      animation-delay: ${rand(0,4)}s;
    `;
    container.appendChild(s);
  }
}

function renderPhotos() {
  const grid = document.getElementById('photos-grid');
  if (grid.children.length > 0) return;

  const rotations = [-3, 2, -2, 3, -1.5, 2.5, -2.5, 1.5, -3.5, 2, -1, 3];

  photos.forEach((photo, i) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    const rot = rotations[i % rotations.length];
    card.style.cssText = `
      --rot: ${rot}deg;
      transform: rotate(${rot}deg);
      animation-delay: ${i * 0.15}s;
    `;

    // Try to load image, fallback to placeholder
    const img = new Image();
    img.onload = () => {
      card.innerHTML = `
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
        <div class="photo-glow"></div>
        <p class="photo-caption">${photo.caption}</p>
      `;
    };
    img.onerror = () => {
      const emoji = placeholderEmojis[i % placeholderEmojis.length];
      card.innerHTML = `
        <div class="photo-placeholder">
          <span>${emoji}</span>
          <span>Foto ${i + 1}</span>
        </div>
        <div class="photo-glow"></div>
        <p class="photo-caption">${photo.caption}</p>
      `;
    };
    img.src = photo.src;

    // Default placeholder while loading
    card.innerHTML = `
      <div class="photo-placeholder">
        <span>${placeholderEmojis[i % placeholderEmojis.length]}</span>
        <span>Foto ${i + 1}</span>
      </div>
      <div class="photo-glow"></div>
      <p class="photo-caption">${photo.caption}</p>
    `;

    // Actually try to load
    setTimeout(() => { img.src = photo.src; }, 10);

    grid.appendChild(card);
  });
}

function setupGalleryContinue() {
  const btn = document.getElementById('gallery-continue-btn');
  const handler = () => {
    btn.removeEventListener('click', handler);
    transitionTo('section-ending', 0);
    setTimeout(initEndingSection, 800);
  };
  btn.addEventListener('click', handler);
}

/* ============================================================
   SECTION 5 — ENDING
   ============================================================ */
function initEnding() {
  // Placeholder
}

function initEndingSection() {
  createEndingStars();
  startHeartsRain();

  const replayBtn = document.getElementById('replay-btn');
  replayBtn.addEventListener('click', () => {
    replayAll();
  });
}

function createEndingStars() {
  const container = document.getElementById('ending-stars');
  if (container.children.length > 0) return;
  for (let i = 0; i < 50; i++) {
    const s = document.createElement('div');
    s.className = 'ending-star';
    const size = rand(1.5, 5);
    s.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${rand(0,100)}%; top: ${rand(0,60)}%;
      animation-duration: ${rand(1.5,4)}s;
      animation-delay: ${rand(0,5)}s;
    `;
    container.appendChild(s);
  }
}

function startHeartsRain() {
  const container = document.getElementById('hearts-rain');
  const heartEmojis = ['💕','💗','💖','💝','🩷','💞','💓','❤️'];

  function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'rain-heart';
    const size = rand(12, 28);
    const left = rand(0, 100);
    const dur  = rand(5, 12);
    const rot  = rand(-30, 30);
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.cssText = `
      left: ${left}%;
      --size: ${size}px;
      font-size: ${size}px;
      --rot: ${rot}deg;
      animation-duration: ${dur}s;
      animation-delay: ${rand(0, 3)}s;
    `;
    container.appendChild(h);
    setTimeout(() => h.remove(), (dur + 3) * 1000);
  }

  // Spawn hearts periodically
  for (let i = 0; i < 15; i++) {
    setTimeout(spawnHeart, i * 300);
  }
  const interval = setInterval(() => {
    if (currentSection !== 'section-ending') { clearInterval(interval); return; }
    spawnHeart();
  }, 600);
}

/* ============================================================
   REPLAY ALL
   ============================================================ */
function replayAll() {
  // Clean up dynamic elements
  document.getElementById('small-bubbles').innerHTML = '';
  document.getElementById('sparkles-bg').innerHTML = '';
  document.getElementById('cloud-stars').innerHTML = '';
  document.getElementById('cloud-sparkles-el').innerHTML = '';
  document.getElementById('bg-balloons').innerHTML = '';
  document.getElementById('confetti-container').innerHTML = '';
  document.getElementById('dissolve-container').innerHTML = '';
  document.getElementById('burst-container').innerHTML = '';
  document.getElementById('hearts-rain').innerHTML = '';
  document.getElementById('ending-stars').innerHTML = '';
  document.getElementById('gallery-sparkles').innerHTML = '';
  document.getElementById('photos-grid').innerHTML = '';

  // Reset bubble
  const outer = document.querySelector('.bubble-outer');
  outer.style.opacity = '';
  outer.style.transform = '';
  outer.style.transition = '';

  // Reset cloud
  const cloudMain = document.querySelector('.cloud-main');
  cloudMain.style.opacity = '';
  cloudMain.style.transform = '';
  cloudMain.style.transition = '';

  // Reset balloon
  const balloon = document.getElementById('balloon-main-el');
  balloon.style.opacity = '';
  balloon.style.transform = '';
  balloon.style.transition = '';

  // Reset hints
  document.querySelectorAll('.cloud-hint, .balloon-hint').forEach(el => {
    el.style.opacity = '';
  });

  // Reset pointerEvents
  document.getElementById('main-bubble').style.pointerEvents = '';
  document.getElementById('main-cloud').style.pointerEvents = '';
  document.getElementById('main-balloon').style.pointerEvents = '';

  // Reset all sections
  document.querySelectorAll('.section').forEach(s => {
    s.classList.remove('active-section','entering-section','hidden-section');
    s.style.opacity = '';
    s.style.transform = '';
    s.style.transition = '';
    s.style.pointerEvents = '';
    s.style.zIndex = '';
  });

  // Restart from section 1
  currentSection = 'section-bubble';
  const bubble = document.getElementById('section-bubble');
  bubble.classList.add('active-section');
  document.querySelectorAll('.section:not(#section-bubble)').forEach(s => {
    s.classList.add('hidden-section');
  });

  // Reinitialize section 1
  initSection1();

  // Add loading overlay briefly
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9998;
    background: linear-gradient(180deg, #ffd6e7, #b8e8ff);
    opacity: 1; transition: opacity 0.8s ease;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Dancing Script', cursive; font-size: 1.4rem;
    color: #a05070;
  `;
  overlay.innerHTML = '🌸 Memulai ulang perjalanan... 🌸';
  document.body.appendChild(overlay);
  setTimeout(() => {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 850);
  }, 1000);
}

/* ============================================================
   GLOBAL PARTICLES CANVAS
   ============================================================ */
function initGlobalParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Subtle floating dust particles
  const particles = [];
  const count = window.innerWidth < 500 ? 20 : 35;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: rand(1, 3),
      vx: rand(-0.15, 0.15),
      vy: rand(-0.3, -0.05),
      alpha: Math.random(),
      alphaDir: Math.random() > 0.5 ? 0.005 : -0.005,
      hue: Math.random() > 0.5 ? '255,180,210' : '180,220,255',
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.alpha += p.alphaDir;

      if (p.alpha >= 0.7 || p.alpha <= 0)  p.alphaDir *= -1;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

/* ============================================================
   UTILITY
   ============================================================ */
function rand(min, max) {
  return Math.random() * (max - min) + min;
}
