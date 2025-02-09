export function initializeNotifications() {
  const notifications = document.querySelector('.notifications');
  const panel = notifications.querySelector('.notification-panel');

  notifications.addEventListener('click', () => {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  });

  document.addEventListener('click', e => {
    if (!notifications.contains(e.target)) {
      panel.style.display = 'none';
    }
  });
}