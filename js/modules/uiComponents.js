// Unified UI component handler
export class UIComponent {
  constructor(selector, options = {}) {
    this.element = document.querySelector(selector);
    this.options = {
      toggleClass: options.toggleClass || 'active',
      closeOnClickOutside: options.closeOnClickOutside !== false,
      onToggle: options.onToggle || (() => {}),
      ...options
    };
    this.isOpen = false;
    
    if (!this.element) return;
    this.init();
  }

  init() {
    if (this.options.triggerSelector) {
      const trigger = document.querySelector(this.options.triggerSelector);
      trigger?.addEventListener('click', () => this.toggle());
    }

    if (this.options.closeOnClickOutside) {
      document.addEventListener('click', (e) => {
        if (!this.element.contains(e.target) && 
            !e.target.matches(this.options.triggerSelector)) {
          this.close();
        }
      });
    }
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.element.classList.add(this.options.toggleClass);
    this.options.onToggle(true);
  }

  close() {
    this.isOpen = false;
    this.element.classList.remove(this.options.toggleClass);
    this.options.onToggle(false);
  }
}

export function initializeUI() {
  // Initialize all UI components
  const sidebar = new UIComponent('.sidebar', {
    triggerSelector: '.mobile-toggle',
    onToggle: (isOpen) => {
      document.querySelector('.mobile-overlay')?.classList.toggle('active', isOpen);
      document.querySelector('.mobile-toggle')?.classList.toggle('active', isOpen);
    }
  });

  const notifications = new UIComponent('.notification-panel', {
    triggerSelector: '.notifications',
    closeOnClickOutside: true
  });

  const userMenu = new UIComponent('.dropdown-menu', {
    triggerSelector: '.profile-menu',
    closeOnClickOutside: true
  });

  const search = new UIComponent('.search-results', {
    triggerSelector: '.search-input',
    closeOnClickOutside: true
  });

  // Handle navigation
  const navItems = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.panel');
  
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetPanel = item.dataset.panel;
      panels.forEach(panel => panel.classList.remove('active'));
      document.getElementById(targetPanel)?.classList.add('active');
      navItems.forEach(navItem => navItem.classList.remove('active'));
      item.classList.add('active');
      
      if (window.innerWidth <= 768) {
        sidebar.close();
      }
    });
  });

  // Touch gestures for sidebar
  let touchStartX = 0;
  document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', e => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) < 50) return;
    if (diff > 0) {
      sidebar.close();
    } else if (touchStartX < 50) {
      sidebar.open();
    }
  }, { passive: true });
}