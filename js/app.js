import { showToast } from './notifications.js';

const searchButton = document.getElementById('open-search');
const toastContainer = document.getElementById('toast-container');

if (searchButton) {
    searchButton.addEventListener('click', () => {
        showToast('Search feature will open soon.', 'warning');
    });
}

if (toastContainer) {
    window.showToast = showToast;
}
