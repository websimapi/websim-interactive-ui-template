export function initializeSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  const navItems = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.panel');

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle('mobile-open');
    }
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        !sidebar.contains(e.target) && 
        !toggle.contains(e.target)) {
      sidebar.classList.remove('mobile-open');
    }
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetPanel = item.dataset.panel;
      
      panels.forEach(panel => panel.classList.remove('active'));
      document.getElementById(targetPanel).classList.add('active');
      
      navItems.forEach(navItem => navItem.classList.remove('active'));
      item.classList.add('active');

      if (window.innerWidth <= 768) {
        sidebar.classList.remove('mobile-open');
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      sidebar.classList.remove('mobile-open');
    }
  });
}