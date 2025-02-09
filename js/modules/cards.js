export function initializeCards() {
  const cards = document.querySelectorAll('.card');
  let draggedCard = null;
  let initialX, initialY, currentX, currentY;
  let xOffset = 0, yOffset = 0;
  let isDragging = false;

  function createCard(options = {}) {
    const { title = '', content = '', draggable = true } = options;
    const card = document.createElement('div');
    card.className = 'card';
    if (draggable) card.classList.add('draggable');
    
    card.innerHTML = `
      <div class="card-header">
        <span class="card-title">${title}</span>
        <div class="card-controls">
          <button class="minimize"></button>
          <button class="maximize"></button>
          <button class="close"></button>
        </div>
      </div>
      <div class="card-content">${content}</div>
    `;

    document.querySelector('.grid-layout').appendChild(card);
    initializeCardBehavior(card);
    return card;
  }

  function initializeCardBehavior(card) {
    const header = card.querySelector('.card-header');
    const controls = card.querySelector('.card-controls');

    if (card.classList.contains('draggable')) {
      header.addEventListener('mousedown', startDragging);
      header.addEventListener('touchstart', startDragging, { passive: true });
    }

    controls.addEventListener('click', e => {
      const button = e.target;
      if (button.classList.contains('minimize')) {
        const content = card.querySelector('.card-content');
        content.style.display = content.style.display === 'none' ? 'block' : 'none';
        card.classList.toggle('minimized');
      } else if (button.classList.contains('maximize')) {
        card.classList.toggle('maximized');
      } else if (button.classList.contains('close')) {
        card.classList.add('closing');
        setTimeout(() => card.remove(), 300);
      }
    });
  }

  // Initialize existing cards
  cards.forEach(initializeCardBehavior);

  function startDragging(e) {
    if (e.target.closest('.card-controls')) return;
    
    isDragging = true;
    draggedCard = this.closest('.card');
    draggedCard.classList.add('dragging');

    if (e.type === 'mousedown') {
      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;
    } else {
      initialX = e.touches[0].clientX - xOffset;
      initialY = e.touches[0].clientY - yOffset;
    }
  }

  document.addEventListener('mousemove', drag);
  document.addEventListener('touchmove', drag, { passive: true });
  document.addEventListener('mouseup', stopDragging);
  document.addEventListener('touchend', stopDragging);

  function drag(e) {
    if (draggedCard) {
      e.preventDefault();

      if (e.type === 'mousemove') {
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
      } else {
        currentX = e.touches[0].clientX - initialX;
        currentY = e.touches[0].clientY - initialY;
      }

      xOffset = currentX;
      yOffset = currentY;

      setTranslate(currentX, currentY, draggedCard);
    }
  }

  function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
  }

  function stopDragging() {
    if (draggedCard) {
      draggedCard.classList.remove('dragging');
      draggedCard = null;
      isDragging = false;
    }
    initialX = currentX;
    initialY = currentY;
  }

  // Expose card API globally
  window.createCard = createCard;
}