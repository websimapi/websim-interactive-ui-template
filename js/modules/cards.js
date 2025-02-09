export function initializeCards() {
  const cards = document.querySelectorAll('.card');
  let draggedCard = null;

  cards.forEach(card => {
    const header = card.querySelector('.card-header');
    const controls = card.querySelector('.card-controls');

    header.addEventListener('mousedown', e => {
      if (e.target === header) {
        draggedCard = card;
        card.classList.add('dragging');
      }
    });

    controls.addEventListener('click', e => {
      const button = e.target;
      if (button.classList.contains('minimize')) {
        const content = card.querySelector('.card-content');
        content.style.display = content.style.display === 'none' ? 'block' : 'none';
      } else if (button.classList.contains('maximize')) {
        card.classList.toggle('maximized');
      } else if (button.classList.contains('close')) {
        card.remove();
      }
    });
  });

  document.addEventListener('mousemove', e => {
    if (draggedCard) {
      const gridLayout = document.querySelector('.grid-layout');
      const rect = gridLayout.getBoundingClientRect();
      
      draggedCard.style.position = 'absolute';
      draggedCard.style.left = e.clientX - rect.left + 'px';
      draggedCard.style.top = e.clientY - rect.top + 'px';
    }
  });

  document.addEventListener('mouseup', () => {
    if (draggedCard) {
      draggedCard.classList.remove('dragging');
      draggedCard.style.position = '';
      draggedCard.style.left = '';
      draggedCard.style.top = '';
      draggedCard = null;
    }
  });
}