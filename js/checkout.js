import { showToast } from './notifications.js';

const form = document.getElementById('payment-form');

function validateCardNumber(value) {
    return /^\d{16}$/.test(value.replace(/\s+/g, ''));
}

function validateExpiry(value) {
    return /^\d{2}\/\d{2}$/.test(value);
}

function validateCVV(value) {
    return /^\d{3}$/.test(value);
}

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('card-name').value.trim();
        const number = document.getElementById('card-number').value;
        const expiry = document.getElementById('card-expiry').value;
        const cvv = document.getElementById('card-cvv').value;

        if (!name || !validateCardNumber(number) || !validateExpiry(expiry) || !validateCVV(cvv)) {
            showToast('Please provide valid payment details.', 'error');
            return;
        }

        showToast('Payment simulation successful. Preparing ticket...', 'success');
        setTimeout(() => {
            window.location.href = 'booking-confirmation.html';
        }, 900);
    });
}
