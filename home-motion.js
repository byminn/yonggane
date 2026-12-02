const homeMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (homeMotion.matches && 'IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main > section, main > .facts, main > .breadcrumb');
  const sectionByTarget = new Map();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
        sectionByTarget.get(entry.target).dataset.reveal = 'shown';
        observer.unobserve(entry.target);
      }
    });
  });

  sections.forEach((section) => {
    section.dataset.reveal = 'pending';
    const target = section.querySelector(':scope > .wrap') ?? section;
    sectionByTarget.set(target, section);
    observer.observe(target);
  });
}
