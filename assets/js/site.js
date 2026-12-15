/* Aryo · Ironship — small progressive enhancements, no dependencies. */
(function () {
  document.documentElement.classList.add('js');

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    var closeMenu = function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  // Reveal-on-scroll (skipped when the visitor prefers reduced motion)
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

/* ---- playful extras: scroll progress, hero parallax, live stars, Konami egg ---- */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Segmented scroll-progress bar
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function updateBar() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  updateBar();

  // Hero parallax (fine pointers only)
  var art = document.querySelector('.hero-art');
  var scene = document.getElementById('hero-scene');
  if (art && scene && !reduce && window.matchMedia('(hover: hover)').matches) {
    art.addEventListener('mousemove', function (e) {
      var r = art.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      scene.style.transform = 'scale(1.06) translate(' + (-dx * 12) + 'px,' + (-dy * 8) + 'px)';
    });
    art.addEventListener('mouseleave', function () { scene.style.transform = ''; });
  }

  // Live GitHub stars (static numbers stay as fallback)
  var spots = document.querySelectorAll('[data-repo-stars]');
  if (spots.length && 'fetch' in window) {
    var seen = {};
    Array.prototype.forEach.call(spots, function (el) { seen[el.getAttribute('data-repo-stars')] = true; });
    Object.keys(seen).forEach(function (repo) {
      fetch('https://api.github.com/repos/Ironship/' + repo)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (j && typeof j.stargazers_count === 'number') {
            document.querySelectorAll('[data-repo-stars="' + repo + '"]').forEach(function (el) {
              el.textContent = j.stargazers_count;
            });
          }
        })
        .catch(function () { /* keep fallback numbers */ });
    });
  }

  // Konami easter egg: ↑ ↑ ↓ ↓ ← → ← → B A
  var seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  var pos = 0;
  document.addEventListener('keydown', function (e) {
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = (key === seq[pos]) ? pos + 1 : (key === seq[0] ? 1 : 0);
    if (pos === seq.length) {
      pos = 0;
      var toast = document.querySelector('.konami-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'konami-toast';
        toast.textContent = '★ ACHIEVEMENT UNLOCKED — Portfolio Explorer. You found the secret level.';
        document.body.appendChild(toast);
      }
      toast.classList.add('show');
      setTimeout(function () { toast.classList.remove('show'); }, 4200);
    }
  });
})();

/* ---- screenshot lightbox: click any framed screenshot for full view ---- */
(function () {
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', 'Screenshot preview. Click or press Escape to close.');
  var lbImg = document.createElement('img');
  var lbCap = document.createElement('div');
  lbCap.className = 'lb-cap';
  lb.appendChild(lbImg); lb.appendChild(lbCap);
  document.body.appendChild(lb);
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var imgs = document.querySelectorAll('.pixel-window .win-body img, .pad-media img, .gallery-strip img');
  Array.prototype.forEach.call(imgs, function (img) {
    if (img.id === 'hero-scene') return;
    img.addEventListener('click', function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lbCap.textContent = (img.alt || 'Screenshot') + ' — click to close';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
})();
