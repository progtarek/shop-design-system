/* ============================================================
   SHop — Web Design System · Interactivity
   ============================================================ */
(function () {
  'use strict';

  /* ---- Theme toggle (persisted) ---- */
  const root = document.documentElement;
  const saved = localStorage.getItem('shop-ds-theme');
  if (saved) root.setAttribute('data-theme', saved);

  function setTheme(t) {
    root.setAttribute('data-theme', t);
    localStorage.setItem('shop-ds-theme', t);
    document.querySelectorAll('.theme-switch button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.theme === t));
    });
  }
  document.querySelectorAll('.theme-switch button').forEach(b => {
    b.addEventListener('click', () => setTheme(b.dataset.theme));
  });
  setTheme(root.getAttribute('data-theme') || 'dark');

  /* ---- Toast ---- */
  const toast = document.getElementById('toast');
  let toastT;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('show'), 1600);
  }

  /* ---- Copy hex on swatch click ---- */
  document.querySelectorAll('.swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      const hex = sw.dataset.hex;
      if (!hex) return;
      navigator.clipboard && navigator.clipboard.writeText(hex).catch(() => {});
      showToast('Copied ' + hex);
    });
  });

  /* ---- Copy token pills ---- */
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      const v = el.dataset.copy;
      navigator.clipboard && navigator.clipboard.writeText(v).catch(() => {});
      showToast('Copied ' + v);
    });
  });

  /* ---- Segmented tabs ---- */
  document.querySelectorAll('.segmented').forEach(seg => {
    seg.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', 'false'));
        btn.setAttribute('aria-selected', 'true');
      });
    });
  });

  /* ---- Filter chips toggle active ---- */
  document.querySelectorAll('.chip[data-toggle]').forEach(chip => {
    const rm = chip.querySelector('.rm');
    if (rm) rm.addEventListener('click', e => {
      e.stopPropagation();
      chip.style.transition = 'opacity .2s, transform .2s';
      chip.style.opacity = '0';
      chip.style.transform = 'scale(.85)';
      setTimeout(() => { chip.style.display = 'none'; }, 200);
    });
    chip.addEventListener('click', () => chip.classList.toggle('active'));
  });

  /* ---- Product fav heart ---- */
  document.querySelectorAll('.product .fav').forEach(fav => {
    fav.addEventListener('click', () => fav.classList.toggle('on'));
  });

  /* ---- Quantity steppers ---- */
  document.querySelectorAll('.stepper').forEach(st => {
    const qtyEl = st.querySelector('.qty');
    const [minus, plus] = st.querySelectorAll('button');
    let q = parseInt(qtyEl.textContent, 10) || 1;
    minus.addEventListener('click', () => { q = Math.max(1, q - 1); qtyEl.textContent = q; });
    plus.addEventListener('click', () => { q = q + 1; qtyEl.textContent = q; });
  });

  /* ---- Cart delete demo ---- */
  document.querySelectorAll('.cart-card .del').forEach(del => {
    del.addEventListener('click', () => {
      const card = del.closest('.cart-card');
      card.style.transition = 'opacity .25s, transform .25s';
      card.style.opacity = '.0';
      card.style.transform = 'translateX(12px)';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'none';
        showToast('Removed from cart');
      }, 600);
    });
  });

  /* ---- Eye toggle on inputs ---- */
  document.querySelectorAll('[data-eye]').forEach(eye => {
    eye.addEventListener('click', () => {
      const input = eye.closest('.input-wrap').querySelector('input');
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
      eye.classList.toggle('off');
    });
  });

  /* ---- Alert dismiss ---- */
  document.querySelectorAll('.alert .a-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = btn.closest('.alert');
      a.style.transition = 'opacity .2s, transform .2s';
      a.style.opacity = '0';
      a.style.transform = 'translateX(8px)';
      setTimeout(() => { a.style.display = 'none'; }, 220);
    });
  });

  /* ---- Payment method rows ---- */
  document.querySelectorAll('.pay-row input[type="radio"]').forEach(r => {
    r.addEventListener('change', () => {
      document.querySelectorAll('.pay-row').forEach(row => row.classList.remove('sel'));
      if (r.checked) r.closest('.pay-row').classList.add('sel');
    });
  });

  /* ---- Select / dropdown ---- */
  document.querySelectorAll('[data-select]').forEach(sel => {
    const menu = sel.parentElement.querySelector('.menu');
    const valEl = sel.querySelector('[data-val]');
    sel.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.classList.contains('open');
      document.querySelectorAll('.menu.open').forEach(m => m.classList.remove('open'));
      document.querySelectorAll('[data-select]').forEach(s => s.setAttribute('aria-expanded', 'false'));
      if (!open) { menu.classList.add('open'); sel.setAttribute('aria-expanded', 'true'); }
    });
    menu.querySelectorAll('[data-opt]').forEach(opt => {
      opt.addEventListener('click', () => {
        menu.querySelectorAll('[data-opt]').forEach(o => o.classList.remove('sel'));
        opt.classList.add('sel');
        if (valEl) valEl.textContent = opt.textContent.trim();
        menu.classList.remove('open');
        sel.setAttribute('aria-expanded', 'false');
      });
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.menu.open').forEach(m => m.classList.remove('open'));
    document.querySelectorAll('[data-select]').forEach(s => s.setAttribute('aria-expanded', 'false'));
  });

  /* ---- Modal ---- */
  const modal = document.getElementById('modal');
  function closeModal() { if (modal) modal.classList.remove('open'); }
  document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', () => modal && modal.classList.add('open')));
  document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', closeModal));
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---- Accordion ---- */
  document.querySelectorAll('[data-accordion]').forEach(acc => {
    acc.querySelectorAll('.acc-item').forEach(item => {
      const head = item.querySelector('.acc-head');
      const body = item.querySelector('.acc-body');
      const sync = () => { body.style.maxHeight = item.classList.contains('open') ? body.scrollHeight + 'px' : '0px'; };
      sync();
      head.addEventListener('click', () => {
        const willOpen = !item.classList.contains('open');
        acc.querySelectorAll('.acc-item').forEach(i => { i.classList.remove('open'); i.querySelector('.acc-body').style.maxHeight = '0px'; });
        if (willOpen) { item.classList.add('open'); sync(); }
      });
    });
  });

  /* ---- Rating ---- */
  document.querySelectorAll('[data-rating]').forEach(rt => {
    const btns = [...rt.querySelectorAll('.stars button')];
    const score = rt.querySelector('.rscore');
    const paint = n => btns.forEach((b, i) => b.classList.toggle('on', i < n));
    btns.forEach((b, i) => {
      b.addEventListener('mouseenter', () => paint(i + 1));
      b.addEventListener('click', () => { rt.dataset.value = i + 1; paint(i + 1); if (score) score.textContent = (i + 1) + '.0 rating'; });
    });
    rt.querySelector('.stars').addEventListener('mouseleave', () => paint(parseInt(rt.dataset.value || '0', 10)));
  });

  /* ---- Pagination ---- */
  document.querySelectorAll('[data-pagination]').forEach(pg => {
    pg.querySelectorAll('button').forEach(b => {
      if (b.querySelector('svg') || b.disabled) return;
      b.addEventListener('click', () => {
        pg.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
      });
    });
  });

  /* ---- Scrollspy for sidebar ---- */
  const links = [...document.querySelectorAll('.side-link[data-target]')];
  const sections = links.map(l => document.getElementById(l.dataset.target)).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => l.classList.toggle('active', l.dataset.target === id));
      }
    });
  }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
  sections.forEach(s => spy.observe(s));

  links.forEach(l => l.addEventListener('click', e => {
    e.preventDefault();
    const el = document.getElementById(l.dataset.target);
    if (el) window.scrollTo({ top: el.offsetTop - 16, behavior: 'smooth' });
  }));
})();
