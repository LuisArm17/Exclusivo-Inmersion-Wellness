/* ============================================
   INMERSIÓN WELLNESS — app.js
   Seguimiento de sesiones, navbar, tracker
   ============================================ */

const STORAGE_KEY = 'inmersion_sesiones_v1';

// ————————————————————————————
// Estado inicial
// ————————————————————————————
let sesionesCompletadas = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

// ————————————————————————————
// Navbar scroll
// ————————————————————————————
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ————————————————————————————
// Hamburger menu
// ————————————————————————————
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '100%';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'rgba(11,30,45,0.98)';
  navLinks.style.padding = '1rem 2rem';
  navLinks.style.gap = '1rem';
  navLinks.style.zIndex = '99';
});

// ————————————————————————————
// Tracker: construir cards
// ————————————————————————————
function buildTracker() {
  const grid = document.getElementById('trackerGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const labels = [
    'Diagnóstico', 'Suboccipitales', 'Escapular', 'Flexores',
    'Columna dorsal', 'Ergonomía', 'Fortalecimiento', 'Cierre final'
  ];

  for (let i = 1; i <= 8; i++) {
    const done = sesionesCompletadas.includes(i);
    const item = document.createElement('div');
    item.className = 'tracker-item' + (done ? ' done' : '');
    item.setAttribute('data-num', i);
    item.innerHTML = `
      <div class="tracker-item-num">${String(i).padStart(2,'0')}</div>
      <div class="tracker-item-check">✓</div>
      <div class="tracker-item-label">${labels[i-1]}</div>
    `;
    item.addEventListener('click', () => toggleSesionDesdeTracker(i));
    grid.appendChild(item);
  }

  updateProgress();
}

// ————————————————————————————
// Toggle desde tracker visual
// ————————————————————————————
function toggleSesionDesdeTracker(num) {
  if (sesionesCompletadas.includes(num)) {
    sesionesCompletadas = sesionesCompletadas.filter(n => n !== num);
  } else {
    sesionesCompletadas.push(num);
  }
  saveAndRefresh();
}

// ————————————————————————————
// Marcar desde botones de sesión
// ————————————————————————————
window.marcarSesion = function(num) {
  if (!sesionesCompletadas.includes(num)) {
    sesionesCompletadas.push(num);
  } else {
    sesionesCompletadas = sesionesCompletadas.filter(n => n !== num);
  }
  saveAndRefresh();
};

// ————————————————————————————
// Guardar y actualizar UI
// ————————————————————————————
function saveAndRefresh() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sesionesCompletadas));
  buildTracker();
  updateSesionCards();
}

// ————————————————————————————
// Actualizar cards de sesión
// ————————————————————————————
function updateSesionCards() {
  for (let i = 1; i <= 8; i++) {
    const card = document.getElementById(`sesion-${i}`);
    const btn  = card ? card.querySelector('.btn-completar') : null;
    if (!card) continue;

    const done = sesionesCompletadas.includes(i);
    if (done) {
      card.classList.add('completed');
      if (btn) {
        btn.classList.add('done');
        btn.querySelector('.btn-text').textContent = 'Completada ✓';
      }
    } else {
      card.classList.remove('completed');
      if (btn) {
        btn.classList.remove('done');
        btn.querySelector('.btn-text').textContent = 'Marcar completada';
      }
    }
  }
}

// ————————————————————————————
// Barra de progreso
// ————————————————————————————
function updateProgress() {
  const count    = sesionesCompletadas.length;
  const bar      = document.getElementById('progressBar');
  const text     = document.getElementById('progressText');
  const logroEl  = document.getElementById('trackerLogro');

  if (bar)  bar.style.width = (count / 8 * 100) + '%';
  if (text) text.textContent = `${count} de 8 sesiones completadas`;
  if (logroEl) logroEl.style.display = count === 8 ? 'block' : 'none';
}

// ————————————————————————————
// Smooth scroll para anclas
// ————————————————————————————
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    // cerrar menú móvil si estaba abierto
    if (navLinks.style.display === 'flex' && navLinks.style.flexDirection === 'column') {
      navLinks.style.display = 'none';
    }
  });
});

// ————————————————————————————
// Animación de entrada con IntersectionObserver
// ————————————————————————————
function initAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.perfil-card, .sesion-card, .pilar, .info-card, .recurso-card, .tracker-container'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.08 + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
}

// ————————————————————————————
// Init
// ————————————————————————————
document.addEventListener('DOMContentLoaded', () => {
  buildTracker();
  updateSesionCards();
  initAnimations();
});
