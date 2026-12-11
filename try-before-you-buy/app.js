/* ==========================================================================
   ImageWorks Creative — Try Before You Buy
   1. Entrance reveals
   2. Navigation (sticky shadow, mobile drawer, submenus)
   3. The build: the canvas follows the step being read
   4. The qualify pop-up
   5. The application form
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  /* 1. Entrance reveals
     ------------------------------------------------------------------------ */
  function setupReveals() {
    const items = document.querySelectorAll('.sf-reveal');

    if (!('IntersectionObserver' in window)) {
      for (const item of items) item.classList.add('is-in');
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

    for (const item of items) observer.observe(item);
  }

  /* 2. Navigation
     ------------------------------------------------------------------------ */
  function setupNav() {
    const nav = document.getElementById('sf-nav');
    if (!nav) return;

    const burger = nav.querySelector('.sf-burger');
    const scrim = document.querySelector('.sf-scrim');
    const mobile = window.matchMedia('(max-width: 1080px)');

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      root.classList.toggle('is-locked', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    burger.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    scrim.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });

    // close the drawer if the viewport grows back to desktop
    mobile.addEventListener('change', (event) => {
      if (!event.matches) setOpen(false);
    });

    // submenus expand on tap inside the drawer
    for (const button of nav.querySelectorAll('button.sf-menu__link')) {
      button.addEventListener('click', () => {
        const expanded = button.parentElement.classList.toggle('is-expanded');
        button.setAttribute('aria-expanded', String(expanded));
      });
    }

    // a shadow under the bar once the page scrolls
    const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 3. The build
     On a wide screen the canvas holds still beside the four steps and draws
     the homepage as far as the step in the middle of the screen. On a narrow
     one it shows the finished page.
     ------------------------------------------------------------------------ */
  function setupBuild() {
    const build = document.getElementById('tb-build');
    const line = document.getElementById('tb-line');
    if (!build || !line || !('IntersectionObserver' in window)) return;

    const wide = window.matchMedia('(min-width: 961px)');
    const steps = [...line.children];
    const caption = document.getElementById('tb-cap');
    const counter = document.getElementById('tb-capn');

    // each layer of the drawing, and the step that brings it in
    const layers = { ge2: 1, ge3: 2, ge4: 3, ge5: 3, ge6: 4 };

    const showStep = (number) => {
      for (const [layer, from] of Object.entries(layers)) {
        build.classList.toggle(layer, number >= from);
      }
      steps.forEach((step, index) => step.classList.toggle('is-on', index === number - 1));
      caption.textContent = steps[number - 1].querySelector('h3').textContent;
      counter.textContent = `Step ${number} of ${steps.length}`;
    };

    const observer = new IntersectionObserver((entries) => {
      if (!wide.matches) return;
      for (const entry of entries) {
        if (entry.isIntersecting) showStep(steps.indexOf(entry.target) + 1);
      }
    }, { rootMargin: '-42% 0px -42% 0px' });
    for (const step of steps) observer.observe(step);

    const setMode = () => {
      if (wide.matches) {
        showStep(1);
        return;
      }
      showStep(steps.length);
      for (const step of steps) step.classList.remove('is-on');
    };
    setMode();
    wide.addEventListener('change', setMode);
  }

  /* 4. The qualify pop-up
     Hover and focus open it in the stylesheet; this is the tap.
     ------------------------------------------------------------------------ */
  function setupTip() {
    const tip = document.querySelector('.tb-tip');
    if (!tip) return;
    const trigger = tip.querySelector('.tb-tip__trigger');

    const setOpen = (open) => {
      tip.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };

    trigger.addEventListener('click', () => setOpen(!tip.classList.contains('is-open')));
    document.addEventListener('click', (event) => {
      if (!tip.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  /* 5. The application form
     Checks the required fields, then shows the thank-you.
     ------------------------------------------------------------------------ */
  function setupForm() {
    const box = document.getElementById('formbox');
    if (!box) return;
    const form = box.querySelector('form');
    const required = [...form.querySelectorAll('input[required]')];

    const check = (input) => {
      const valid = input.checkValidity() && input.value.trim() !== '';
      input.closest('.tb-field').classList.toggle('bad', !valid);
      input.setAttribute('aria-invalid', String(!valid));
      return valid;
    };

    for (const input of required) {
      input.addEventListener('blur', () => {
        if (input.value) check(input);
      });
      input.addEventListener('input', () => {
        if (input.closest('.tb-field').classList.contains('bad')) check(input);
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = required.filter((input) => !check(input));
      if (invalid.length) {
        invalid[0].focus();
        return;
      }
      box.classList.add('done');
    });
  }

  setupReveals();
  setupNav();
  setupBuild();
  setupTip();
  setupForm();
})();
