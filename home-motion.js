const homeMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (homeMotion.matches && 'IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main > section, main > .facts, main > .breadcrumb');
  const sectionByTarget = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      sectionByTarget.get(entry.target).dataset.reveal = 'shown';
      sectionObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -64px 0px' });

  const scrollTargets = [];
  for (const section of sections) {
    section.dataset.reveal = 'pending';
    const target = section.querySelector(':scope > .wrap') ?? section;
    sectionByTarget.set(target, section);
    if (section.matches('.hero')) sectionObserver.observe(target);
    else scrollTargets.push(target);
  }

  const cards = document.querySelectorAll(
    'main :is(.card, .product-card, .certificate-grid > li, .country-grid > article, ' +
    '.production-foundations li, .product-category-grid > a, .contact-channel, .contact-grid > form, ' +
    '.company-steps > li, .company-timeline > li, .company-sales-chart, .facts .wrap > div, ' +
    '.wholesale-product, .visit-map, .visit-info, .quality-layout > dl, .detail-table)'
  );
  const cardObserver = new IntersectionObserver((entries) => {
    let position = 0;
    for (const entry of entries) {
      const card = entry.target;
      if (!entry.isIntersecting) continue;
      card.style.setProperty('--card-delay', `${position++ * 85}ms`);
      card.dataset.cardReveal = 'shown';
      cardObserver.unobserve(card);
    }
  }, { rootMargin: '0px 0px -112px 0px' });

  for (const card of cards) {
    card.dataset.cardReveal = 'pending';
  }

  const observeScrollContent = () => {
    for (const target of scrollTargets) sectionObserver.observe(target);
    for (const card of cards) cardObserver.observe(card);
  };

  if (window.scrollY > 0 || document.documentElement.scrollHeight <= window.innerHeight) {
    observeScrollContent();
  } else {
    window.addEventListener('scroll', observeScrollContent, { once: true, passive: true });
  }
}
