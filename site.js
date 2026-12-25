/* ============================================================
   المرصد · المظهر وحجم الخط والطباعة (مشترك بين الصفحات)
   ============================================================ */
(function () {
  var root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- المظهر: ثلاثة أوضاع ---------- */
  var themes = ['light', 'paper', 'dark'];
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-btn]'));
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    themeButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-btn') === t ? 'true' : 'false');
    });
    set('marsad-theme', t);
  }
  var savedTheme = get('marsad-theme');
  setTheme(themes.indexOf(savedTheme) > -1 ? savedTheme : 'light');
  themeButtons.forEach(function (b) {
    b.addEventListener('click', function () { setTheme(b.getAttribute('data-theme-btn')); });
  });

  /* ---------- حجم الخط ---------- */
  var steps = [0.9, 1, 1.1, 1.2, 1.3];
  var pctEl = document.getElementById('fontPct');
  var fsIndex = parseInt(get('marsad-fs'), 10);
  if (isNaN(fsIndex) || fsIndex < 0 || fsIndex >= steps.length) fsIndex = 1;
  function applyFs() {
    root.style.setProperty('--fs', steps[fsIndex]);
    if (pctEl) pctEl.textContent = Math.round(steps[fsIndex] * 100) + '%';
    set('marsad-fs', fsIndex);
  }
  applyFs();
  var down = document.getElementById('fontDown'), up = document.getElementById('fontUp');
  if (down) down.addEventListener('click', function () { if (fsIndex > 0) { fsIndex--; applyFs(); } });
  if (up) up.addEventListener('click', function () { if (fsIndex < steps.length - 1) { fsIndex++; applyFs(); } });

  /* ---------- الطباعة ---------- */
  var printBtn = document.getElementById('printBtn');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  /* ---------- ظهور الأقسام ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function showAll() {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px' });
      reveals.forEach(function (el) { io.observe(el); });
      setTimeout(showAll, 1500);
    } else {
      showAll();
    }
  }
})();

