export function initializeSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.mobile-toggle');
  const navItems = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.panel');
  const mobileOverlay = document.createElement('div');
  mobileOverlay.className = 'mobile-overlay';
  document.body.appendChild(mobileOverlay);

  function toggleSidebar() {
    sidebar.classList.toggle('mobile-open');
    mobileOverlay.classList.toggle('active');
    toggle.classList.toggle('active');
  }

  toggle.addEventListener('click', toggleSidebar);
  mobileOverlay.addEventListener('click', toggleSidebar);

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetPanel = item.dataset.panel;
      panels.forEach(panel => panel.classList.remove('active'));
      document.getElementById(targetPanel).classList.add('active');
      navItems.forEach(navItem => navItem.classList.remove('active'));
      item.classList.add('active');
      if (window.innerWidth <= 768) toggleSidebar();
    });
  });

  // Handle swipe gestures
  let touchStartX = 0;
  document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', e => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) < 50) return;
    
    if (diff > 0) {
      sidebar.classList.remove('mobile-open');
      mobileOverlay.classList.remove('active');
    } else if (touchStartX < 50) {
      sidebar.classList.add('mobile-open');
      mobileOverlay.classList.add('active');
    }
  }, { passive: true });
}