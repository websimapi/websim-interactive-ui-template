export function initializeSearch() {
  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');

  searchInput.addEventListener('input', e => {
    const value = e.target.value;
    
    if (value.length > 0) {
      searchResults.style.display = 'block';
      // Implement search functionality here
    } else {
      searchResults.style.display = 'none';
    }
  });

  document.addEventListener('click', e => {
    if (!searchInput.contains(e.target)) {
      searchResults.style.display = 'none';
    }
  });
}