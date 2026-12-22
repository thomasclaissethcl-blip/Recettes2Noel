(() => {
  'use strict';
  const nav = document.querySelector('.navigation');
  const links = Array.from(nav.querySelectorAll('a[data-section]'));
  const sections = links.map(link => document.getElementById(link.dataset.section));
  let scheduled = false;
  function refresh() {
    scheduled = false;
    const navHeight = Math.ceil(nav.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--nav-height', navHeight + 'px');
    const threshold = navHeight + 55;
    let active = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) active = section.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      active = sections[sections.length - 1].id;
    }
    for (const link of links) {
      if (link.dataset.section === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function queue() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(refresh);
    }
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  window.addEventListener('hashchange', queue);
  window.addEventListener('load', queue);
  refresh();
})();
