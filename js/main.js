import { initializeUI } from './modules/uiComponents.js';
import { initializeCards } from './modules/cards.js';
import { initializeChart } from './modules/chart.js';

document.addEventListener('DOMContentLoaded', () => {
  initializeUI();
  initializeCards();
  initializeChart();
});