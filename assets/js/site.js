/* Aryo · Ironship — progressive enhancements, zero dependencies. */
(() => {
  document.documentElement.classList.add('js');

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    const closeMenu = () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Scroll progress bar (JS fallback only when CSS scroll-driven animations are unsupported)
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  if (!(window.CSS && CSS.supports('animation-timeline', 'scroll()'))) {
    let ticking = false;
    const updateBar = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;
      bar.style.setProperty('--scroll-progress', String(pct));
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    updateBar();
  }

  // Reveal-on-scroll (opt-in only when reduced motion is not preferred)
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = [...document.querySelectorAll('.reveal')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    reveals.forEach((el) => io.observe(el));
  }

  // Native <dialog closedby="any"> screenshot lightbox
  const triggers = [...document.querySelectorAll('.shot-trigger')];
  if (triggers.length) {
    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox-dialog';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'lb-title');
    dialog.innerHTML =
      '<div class="lb-header">' +
        '<h2 id="lb-title" class="lb-title">Screenshot preview</h2>' +
        '<form method="dialog"><button type="submit" class="lb-close" autofocus>Close</button></form>' +
      '</div>' +
      '<div class="lb-stage"><img alt=""></div>' +
      '<p class="lb-cap"></p>';
    document.body.appendChild(dialog);

    const lbTitle = dialog.querySelector('#lb-title');
    const lbImg = dialog.querySelector('.lb-stage img');
    const lbCap = dialog.querySelector('.lb-cap');

    // Light-dismiss fallback for browsers without native dialog.closedBy (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
    }

    for (const btn of triggers) {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        if (!img) return;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        const title = btn.getAttribute('data-lb-title') || 'Screenshot preview';
        lbTitle.textContent = title;
        lbCap.textContent = img.alt || title;
        dialog.showModal();
      });
    }
  }

  // Category filter on WoW Addons page
  const filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    const buttons = [...filterBar.querySelectorAll('[data-filter]')];
    const items = [...document.querySelectorAll('[data-category]')];
    const status = filterBar.querySelector('.filter-status');

    const applyFilter = (cat) => {
      let visible = 0;
      for (const btn of buttons) {
        btn.setAttribute('aria-pressed', String(btn.dataset.filter === cat));
      }
      for (const item of items) {
        const cats = (item.dataset.category || '').split(/\s+/);
        const show = cat === 'all' || cats.includes(cat);
        item.hidden = !show;
        if (show) visible++;
      }
      if (status) {
        status.textContent = visible === items.length
          ? `Showing all ${items.length} sections`
          : `Showing ${visible} of ${items.length}`;
      }
    };

    for (const btn of buttons) {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
    }

    // If URL hash points inside a hidden category, reset to All
    const syncHash = () => {
      if (!location.hash) return;
      const target = document.getElementById(location.hash.slice(1));
      if (target && target.closest('[hidden]')) applyFilter('all');
    };
    window.addEventListener('hashchange', syncHash);
    syncHash();
  }

  // Live GitHub metadata hydration (cached 1h in sessionStorage)
  const CACHE_PREFIX = 'ironship-gh-';
  const CACHE_MS = 60 * 60 * 1000;

  const fetchCached = async (key, url) => {
    try {
      const raw = sessionStorage.getItem(CACHE_PREFIX + key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.at < CACHE_MS) return parsed.data;
      }
    } catch { /* ignore storage errors */ }

    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return null;
    const data = await res.json();
    try {
      sessionStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ at: Date.now(), data }));
    } catch { /* ignore storage errors */ }
    return data;
  };

  if ('fetch' in window) {
    const starNodes = [...document.querySelectorAll('[data-repo-stars]')];
    const starRepos = [...new Set(starNodes.map((n) => n.dataset.repoStars).filter(Boolean))];
    for (const repo of starRepos) {
      fetchCached('repo-' + repo, `https://api.github.com/repos/Ironship/${encodeURIComponent(repo)}`)
        .then((j) => {
          if (j && typeof j.stargazers_count === 'number') {
            document.querySelectorAll(`[data-repo-stars="${repo}"]`).forEach((el) => {
              el.textContent = String(j.stargazers_count);
            });
          }
        })
        .catch(() => { /* keep static fallback */ });
    }

    const relNodes = [...document.querySelectorAll('[data-repo-release]')];
    const relRepos = [...new Set(relNodes.map((n) => n.dataset.repoRelease).filter(Boolean))];
    for (const repo of relRepos) {
      fetchCached('rel-' + repo, `https://api.github.com/repos/Ironship/${encodeURIComponent(repo)}/releases/latest`)
        .then((j) => {
          if (!j || j.draft || j.prerelease || !j.tag_name) return;
          const clean = String(j.tag_name).replace(/^WordHunter/, 'v').replace(/^v?/, 'v');
          document.querySelectorAll(`[data-repo-release="${repo}"]`).forEach((el) => {
            el.textContent = clean;
          });
        })
        .catch(() => { /* keep static fallback */ });
    }
  }
})();
