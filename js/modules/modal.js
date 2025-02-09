export function initializeModal() {
  const modalContainer = document.querySelector('.modal-container');
  if (!modalContainer) return;

  const modals = {};
  
  function showModal(id, options = {}) {
    const { title = '', content = '', onConfirm = () => {} } = options;
    modalContainer.style.display = 'flex';
    modalContainer.classList.add('active');
    
    if (title) modalContainer.querySelector('.modal-header h3').textContent = title;
    if (content) modalContainer.querySelector('.modal-content').innerHTML = content;
    
    const confirmBtn = modalContainer.querySelector('.modal-btn.confirm');
    confirmBtn.onclick = () => {
      onConfirm();
      closeModal();
    };
  }

  function closeModal() {
    modalContainer.classList.remove('active');
    setTimeout(() => modalContainer.style.display = 'none', 300);
  }

  const closeButton = modalContainer.querySelector('.close-modal');
  const cancelButton = modalContainer.querySelector('.modal-btn.cancel');

  if (closeButton) closeButton.addEventListener('click', closeModal);
  if (cancelButton) cancelButton.addEventListener('click', closeModal);

  modalContainer.addEventListener('click', e => {
    if (e.target === modalContainer) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalContainer.style.display === 'flex') {
      closeModal();
    }
  });

  // Expose modal API globally
  window.showModal = showModal;
  window.closeModal = closeModal;
}