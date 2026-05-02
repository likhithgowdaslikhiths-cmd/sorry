/* ========================
   PETAL RAIN
======================== */
const petals = ['🌸', '🌺', '❤️', '🌹', '💗', '✿', '♡'];
const petalsContainer = document.getElementById('petals');

function spawnPetal() {
  const el = document.createElement('span');
  el.classList.add('petal');
  el.textContent = petals[Math.floor(Math.random() * petals.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (0.8 + Math.random() * 0.9) + 'rem';
  const duration = 7 + Math.random() * 8;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay = (Math.random() * 3) + 's';
  petalsContainer.appendChild(el);

  // Remove after animation completes
  setTimeout(() => el.remove(), (duration + 3) * 1000);
}

// Spawn petals at an interval
for (let i = 0; i < 14; i++) {
  setTimeout(spawnPetal, i * 500);
}
setInterval(spawnPetal, 1400);


/* ========================
   TYPEWRITER EFFECT
======================== */
const typeMessage =
  "I woke up this morning and the first thing I felt was the ache of knowing I hurt you. " +
  "Not guilt alone — but a deeper, quieter sadness, because you are someone who deserves nothing " +
  "but kindness, and yesterday I gave you less than that. I am genuinely, wholeheartedly sorry.";

const messageEl = document.getElementById('typedMessage');
const cursorEl  = document.getElementById('cursor');
const extrasEl  = document.getElementById('extras');

let charIndex = 0;
const TYPING_SPEED = 28; // ms per character

function type() {
  if (charIndex < typeMessage.length) {
    messageEl.textContent += typeMessage.charAt(charIndex);
    charIndex++;
    setTimeout(type, TYPING_SPEED + Math.random() * 20);
  } else {
    // Typing done — hide cursor, reveal extras
    cursorEl.style.animation = 'none';
    cursorEl.style.opacity  = '0';

    setTimeout(() => {
      extrasEl.classList.add('visible');
    }, 500);
  }
}

// Start typewriter after card fades in
setTimeout(type, 1800);


/* ========================
   MUSIC TOGGLE
======================== */
const musicBtn   = document.getElementById('musicToggle');
const bgMusic    = document.getElementById('bgMusic');
let   musicPlaying = false;

bgMusic.volume = 0.35;

musicBtn.addEventListener('click', () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
    musicBtn.title = 'Play music';
  } else {
    bgMusic.play().catch(() => {
      // Autoplay blocked — silently fail
    });
    musicBtn.classList.add('playing');
    musicBtn.title = 'Pause music';
  }
  musicPlaying = !musicPlaying;
});


/* ========================
   FORGIVE ME BUTTON
======================== */
const forgiveBtn      = document.getElementById('forgiveBtn');
const forgivenOverlay = document.getElementById('forgivenOverlay');
const closeOverlay    = document.getElementById('closeOverlay');
const burstHearts     = document.getElementById('burstHearts');

const burstEmojis = ['❤️', '💕', '💖', '🌹', '💗', '💓', '✨', '🌸'];

function launchHearts() {
  burstHearts.innerHTML = '';
  const count = 22;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const h = document.createElement('span');
      h.classList.add('burst-heart');
      h.textContent = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
      h.style.left  = (10 + Math.random() * 80) + '%';
      h.style.bottom = (10 + Math.random() * 20) + '%';
      const scale = 0.8 + Math.random() * 1;
      h.style.fontSize = scale + 'rem';
      const delay = Math.random() * 0.6;
      h.style.animationDelay = delay + 's';
      h.style.animationDuration = (1.2 + Math.random() * 0.8) + 's';
      burstHearts.appendChild(h);

      setTimeout(() => h.remove(), 2500);
    }, i * 80);
  }
}

forgiveBtn.addEventListener('click', () => {
  forgivenOverlay.classList.add('active');
  launchHearts();

  // Repeat heart bursts
  const interval = setInterval(launchHearts, 2200);

  // Stop after overlay closes
  closeOverlay.addEventListener('click', () => clearInterval(interval), { once: true });
});

closeOverlay.addEventListener('click', () => {
  forgivenOverlay.classList.remove('active');
});

// Close on backdrop click
forgivenOverlay.addEventListener('click', (e) => {
  if (e.target === forgivenOverlay) {
    forgivenOverlay.classList.remove('active');
  }
});
