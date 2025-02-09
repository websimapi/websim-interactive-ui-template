export function initializeModal() {
  // Only initialize if modal elements exist
  const modalContainer = document.querySelector('.modal-container');
  if (!modalContainer) return;

  const closeButton = modalContainer.querySelector('.close-modal');
  const cancelButton = modalContainer.querySelector('.modal-btn.cancel');

  function closeModal() {
    modalContainer.style.display = 'none';
  }

  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  if (cancelButton) {
    cancelButton.addEventListener('click', closeModal);
  }

  modalContainer.addEventListener('click', e => {
    if (e.target === modalContainer) {
      closeModal();
    }
  });
}