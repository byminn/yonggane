const homeMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (homeMotion.matches && 'IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main > section, main > .facts, main > .breadcrumb');
  const cards = document.querySelectorAll(
    'main :is(.card, .product-card, .certificate-grid > li, .country-grid > article, ' +
    '.production-foundations li, .product-category-grid > a, .contact-channel)'
  );
  const revealByTarget = new Map();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
        const element = revealByTarget.get(entry.target);
        if ('cardReveal' in element.dataset) {
          element.dataset.cardReveal = 'shown';
        } else {
          element.dataset.reveal = 'shown';
        }
        observer.unobserve(entry.target);
      }
    });
  });

  sections.forEach((section) => {
    section.dataset.reveal = 'pending';
    const target = section.querySelector(':scope > .wrap') ?? section;
    revealByTarget.set(target, section);
    observer.observe(target);
  });

  cards.forEach((card) => {
    card.dataset.cardReveal = 'pending';
    revealByTarget.set(card, card);
    observer.observe(card);
  });
}
