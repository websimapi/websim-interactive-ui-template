import { initializeSidebar } from './modules/sidebar.js';
import { initializeCards } from './modules/cards.js';
import { initializeNotifications } from './modules/notifications.js';
import { initializeUserMenu } from './modules/userMenu.js';
import { initializeModal } from './modules/modal.js';
import { initializeChart } from './modules/chart.js';
import { initializeSearch } from './modules/search.js';

document.addEventListener('DOMContentLoaded', () => {
  initializeSidebar();
  initializeCards();
  initializeNotifications();
  initializeUserMenu();
  initializeModal();
  initializeChart();
  initializeSearch();
});