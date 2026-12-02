const homeMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (homeMotion.matches && 'IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main > section, main > .facts, main > .breadcrumb');
  const sectionByTarget = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue;
      sectionByTarget.get(entry.target).dataset.reveal = 'shown';
      sectionObserver.unobserve(entry.target);
    }
  });

  for (const section of sections) {
    section.dataset.reveal = 'pending';
    const target = section.querySelector(':scope > .wrap') ?? section;
    sectionByTarget.set(target, section);
    sectionObserver.observe(target);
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
      if (entry.isIntersecting) {
        card.style.setProperty('--card-delay', `${position++ * 85}ms`);
        card.dataset.cardReveal = 'shown';
      } else if (entry.boundingClientRect.bottom <= 0) {
        card.dataset.cardReveal = 'passed';
      } else {
        continue;
      }
      cardObserver.unobserve(card);
    }
  });

  for (const card of cards) {
    card.dataset.cardReveal = 'pending';
    cardObserver.observe(card);
  }
}
