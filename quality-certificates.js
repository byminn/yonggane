const certificateDialog = document.querySelector('.certificate-dialog');

if (certificateDialog && typeof certificateDialog.showModal === 'function') {
  const title = certificateDialog.querySelector('h2');
  const preview = certificateDialog.querySelector('img');
  const close = certificateDialog.querySelector('button');

  for (const card of document.querySelectorAll('.certificate-card')) {
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      event.preventDefault();
      title.textContent = card.dataset.title;
      preview.alt = card.dataset.title + ' 공개용 이미지';
      preview.src = card.href;
      certificateDialog.showModal();
      certificateDialog.scrollTop = 0;
    });
  }

  close.addEventListener('click', () => certificateDialog.close());
}
