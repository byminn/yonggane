const reducedGalleryMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const gallery of document.querySelectorAll('.catalog-gallery')) {
  const track = gallery.querySelector('.gallery-track');
  const slides = [...track.children];
  const controls = gallery.querySelector('.gallery-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const count = controls.querySelector('output');

  function currentIndex() {
    return Math.round(track.scrollLeft / track.clientWidth);
  }

  function updateControls() {
    const index = currentIndex();
    count.value = `${index + 1} / ${slides.length}`;
    buttons[0].setAttribute('aria-disabled', String(index === 0));
    buttons[1].setAttribute('aria-disabled', String(index >= slides.length - 1));
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-disabled') === 'true') return;
      track.scrollTo({
        left: (currentIndex() + Number(button.dataset.step)) * track.clientWidth,
        behavior: reducedGalleryMotion.matches ? 'auto' : 'smooth',
      });
    });
  }
  track.addEventListener('scroll', updateControls, { passive: true });
  gallery.dataset.ready = '';
  controls.hidden = false;
  updateControls();
}
