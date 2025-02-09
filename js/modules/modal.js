export function initializeModal() {
  const modalContainer = document.querySelector('.modal-container');
  const closeButton = document.querySelector('.close-modal');
  const cancelButton = document.querySelector('.modal-btn.cancel');

  function closeModal() {
    modalContainer.style.display = 'none';
  }

  closeButton.addEventListener('click', closeModal);
  cancelButton.addEventListener('click', closeModal);

  modalContainer.addEventListener('click', e => {
    if (e.target === modalContainer) {
      closeModal();
    }
  });
}