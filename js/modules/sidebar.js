export function initializeSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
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

      if (window.innerWidth <= 768) {
        toggleSidebar();
      }
    });
  });

  // Add active state to current panel on load
  const currentPanel = document.querySelector('.panel.active');
  if (currentPanel) {
    const currentNavItem = document.querySelector(`[data-panel="${currentPanel.id}"]`);
    if (currentNavItem) {
      currentNavItem.classList.add('active');
    }
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      sidebar.classList.remove('mobile-open');
      mobileOverlay.classList.remove('active');
    }
  });

  // Handle swipe gestures for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const SWIPE_THRESHOLD = 50;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < SWIPE_THRESHOLD) return;

    if (difference > 0) { // Swipe left
      sidebar.classList.remove('mobile-open');
      mobileOverlay.classList.remove('active');
    } else { // Swipe right
      if (touchStartX < 50) { // Only if swipe starts near the edge
        sidebar.classList.add('mobile-open');
        mobileOverlay.classList.add('active');
      }
    }
  }
}