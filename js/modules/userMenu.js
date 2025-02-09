export function initializeUserMenu() {
  const profileMenu = document.querySelector('.profile-menu');
  const dropdown = profileMenu.querySelector('.dropdown-menu');

  profileMenu.addEventListener('click', () => {
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
  });

  document.addEventListener('click', e => {
    if (!profileMenu.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  });
}