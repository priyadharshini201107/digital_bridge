/* ============================================
   DIGITAL BRIDGE - Main JavaScript
   ============================================ */

/* ---------- Navbar Hamburger ---------- */
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

/* ---------- Active Nav Link ---------- */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === path);
  });
}
setActiveNav();

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
}
initScrollReveal();

/* ---------- Toast Helper ---------- */
function showToast(message, type = 'success', duration = 3000) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ============================================================
   INDEX PAGE – Hero counter animation
   ============================================================ */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 28);
  });
}
if (document.querySelector('[data-count]')) {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateCounters(); observer.disconnect(); }
  }, { threshold: 0.5 });
  const el = document.querySelector('[data-count]');
  if (el) observer.observe(el.closest('.hero-stats') || el);
}

/* ============================================================
   RESOURCES PAGE
   ============================================================ */
const resourceSearch = document.getElementById('resourceSearch');
const categoryFilter = document.getElementById('categoryFilter');
const filterTabs     = document.querySelectorAll('.filter-tab');
const resourceCards  = document.querySelectorAll('.resource-card');
const noResults      = document.getElementById('noResults');

let activeTab = 'all';

function filterResources() {
  const query = resourceSearch ? resourceSearch.value.toLowerCase() : '';
  const category = categoryFilter ? categoryFilter.value : 'all';
  let visible = 0;

  resourceCards.forEach(card => {
    const title    = (card.dataset.title    || '').toLowerCase();
    const subject  = (card.dataset.subject  || '').toLowerCase();
    const tags     = (card.dataset.tags     || '').toLowerCase();
    const cardCat  = (card.dataset.category || '').toLowerCase();

    const matchQuery    = !query || title.includes(query) || subject.includes(query) || tags.includes(query);
    const matchCategory = category === 'all' || cardCat === category;
    const matchTab      = activeTab === 'all' || cardCat === activeTab;

    const show = matchQuery && matchCategory && matchTab;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
}

if (resourceSearch)  resourceSearch.addEventListener('input', filterResources);
if (categoryFilter)  categoryFilter.addEventListener('change', filterResources);

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeTab = tab.dataset.tab;
    filterResources();
  });
});

/* ============================================================
   DASHBOARD PAGE
   ============================================================ */
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar       = document.getElementById('dashSidebar');

if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== sidebarToggle)
      sidebar.classList.remove('open');
  });
}

// Sidebar link active state
document.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// Animate progress bars on dashboard
function animateProgressBars() {
  document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
    setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
  });
}
if (document.querySelector('.progress-fill[data-width]')) {
  animateProgressBars();
}

/* ============================================================
   AUTH PAGE (login.html)
   ============================================================ */
const authTabs      = document.querySelectorAll('.auth-tab');
const loginForm     = document.getElementById('loginForm');
const signupForm    = document.getElementById('signupForm');

authTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    authTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    if (loginForm)  loginForm.style.display  = target === 'login'  ? 'block' : 'none';
    if (signupForm) signupForm.style.display = target === 'signup' ? 'block' : 'none';
  });
});

/* --- Eye Toggle --- */
document.querySelectorAll('.eye-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling || btn.closest('.input-wrap').querySelector('input');
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.innerHTML = show ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
  });
});

/* --- Password Strength --- */
const pwInput = document.getElementById('signupPassword');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

function checkStrength(pw) {
  let score = 0;
  if (pw.length >= 8)              score++;
  if (/[A-Z]/.test(pw))           score++;
  if (/[0-9]/.test(pw))           score++;
  if (/[^A-Za-z0-9]/.test(pw))    score++;
  return score;
}
if (pwInput && strengthFill) {
  pwInput.addEventListener('input', () => {
    const score = checkStrength(pwInput.value);
    const levels = [
      { pct: '0%',   color: '#e74c3c', label: '' },
      { pct: '25%',  color: '#e74c3c', label: 'Weak' },
      { pct: '50%',  color: '#f4a61a', label: 'Fair' },
      { pct: '75%',  color: '#2563a8', label: 'Good' },
      { pct: '100%', color: '#28a460', label: 'Strong' },
    ];
    strengthFill.style.width = levels[score].pct;
    strengthFill.style.background = levels[score].color;
    if (strengthText) strengthText.textContent = levels[score].label ? `Strength: ${levels[score].label}` : '';
  });
}

/* --- Validation Helpers --- */
function showError(inputId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(inputId + 'Error');
  if (input) input.classList.add('error');
  if (err)   { err.textContent = msg; err.classList.add('show'); }
}
function clearError(inputId) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(inputId + 'Error');
  if (input) { input.classList.remove('error'); input.classList.add('success'); }
  if (err)   err.classList.remove('show');
}
function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

/* --- Login Validation --- */
if (loginForm) {
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const email = document.getElementById('loginEmail');
    const pass  = document.getElementById('loginPassword');
    ['loginEmail', 'loginPassword'].forEach(id => { const el = document.getElementById(id); if (el) { el.classList.remove('error','success'); } });
    document.querySelectorAll('.field-error').forEach(el => el.classList.remove('show'));

    if (!email || !email.value.trim())           { showError('loginEmail', 'Email is required'); ok = false; }
    else if (!isValidEmail(email.value.trim()))  { showError('loginEmail', 'Enter a valid email address'); ok = false; }
    else clearError('loginEmail');

    if (!pass || !pass.value)                    { showError('loginPassword', 'Password is required'); ok = false; }
    else if (pass.value.length < 6)              { showError('loginPassword', 'Password must be at least 6 characters'); ok = false; }
    else clearError('loginPassword');

    if (ok) {
      const btn = loginForm.querySelector('[type=submit]');
      btn.textContent = 'Signing in…';
      btn.disabled = true;
      setTimeout(() => {
        showToast('Welcome back! Redirecting to dashboard…', 'success');
        setTimeout(() => window.location.href = 'dashboard.html', 1400);
      }, 1000);
    }
  });
}

/* --- Signup Validation --- */
if (signupForm) {
  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const fields = ['signupName','signupEmail','signupPassword','signupConfirm'];
    fields.forEach(id => {
      const el = document.getElementById(id);
      const err = document.getElementById(id + 'Error');
      if (el) el.classList.remove('error','success');
      if (err) err.classList.remove('show');
    });

    const name    = document.getElementById('signupName');
    const email   = document.getElementById('signupEmail');
    const pass    = document.getElementById('signupPassword');
    const confirm = document.getElementById('signupConfirm');
    const terms   = document.getElementById('agreeTerms');

    if (!name || name.value.trim().length < 2)        { showError('signupName', 'Name must be at least 2 characters'); ok = false; }
    else clearError('signupName');
    if (!email || !isValidEmail(email.value.trim()))  { showError('signupEmail', 'Enter a valid email address'); ok = false; }
    else clearError('signupEmail');
    if (!pass || pass.value.length < 8)               { showError('signupPassword', 'Password must be at least 8 characters'); ok = false; }
    else clearError('signupPassword');
    if (!confirm || confirm.value !== (pass && pass.value)) { showError('signupConfirm', 'Passwords do not match'); ok = false; }
    else if (confirm) clearError('signupConfirm');
    if (terms && !terms.checked)                      { showToast('Please agree to the Terms & Privacy Policy', 'warning'); ok = false; }

    if (ok) {
      const btn = signupForm.querySelector('[type=submit]');
      btn.textContent = 'Creating account…';
      btn.disabled = true;
      setTimeout(() => {
        const succ = document.getElementById('signupSuccess');
        if (succ) succ.classList.add('show');
        showToast('Account created! Welcome to Digital Bridge 🎉', 'success');
        setTimeout(() => window.location.href = 'dashboard.html', 2000);
      }, 1200);
    }
  });
}

/* --- Real-time field clear on input --- */
document.querySelectorAll('.input-wrap input').forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('error');
    const err = document.getElementById(input.id + 'Error');
    if (err) err.classList.remove('show');
  });
});

/* ============================================================
   Smooth page transitions
   ============================================================ */
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
  link.addEventListener('click', e => {
    e.preventDefault();
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.2s ease';
    setTimeout(() => window.location.href = href, 210);
  });
});
window.addEventListener('pageshow', () => {
  document.body.style.opacity = '1';
});
document.body.style.opacity = '1';
document.body.style.transition = 'opacity 0.3s ease';
