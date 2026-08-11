import { initializeStorage, getBookings, getCurrentUser, saveBookings, setCurrentUser, getUsers, saveUsers } from './storage.js';
import { showToast } from './notifications.js';

initializeStorage();

const bookingList = document.getElementById('booking-list');
const checkoutForm = document.getElementById('payment-form');
const confirmationActions = document.querySelector('.confirmation-actions');

function renderBookings() {
    const user = getCurrentUser();
    if (!bookingList || !user) return;
    const bookings = getBookings().filter((booking) => booking.email === user.email);

    if (!bookings.length) {
        bookingList.innerHTML = '<div class="empty-state"><h3>No bookings yet</h3><p>Book a movie and your experience will appear here.</p></div>';
        return;
    }

    bookingList.innerHTML = bookings.map((booking) => `
        <article class="booking-card">
            <div>
                <h3>${booking.movie}</h3>
                <p>${booking.cinema} · ${booking.date} · ${booking.time}</p>
                <p>Seats: ${booking.seats.join(', ')}</p>
            </div>
            <div class="booking-meta">
                <span>${booking.status}</span>
                <span>${booking.total}</span>
            </div>
        </article>
    `).join('');
}

if (bookingList) {
    renderBookings();
}

if (checkoutForm) {
    checkoutForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('card-name').value.trim();
        const number = document.getElementById('card-number').value.replace(/\s+/g, '');
        const expiry = document.getElementById('card-expiry').value.trim();
        const cvv = document.getElementById('card-cvv').value.trim();

        if (!name || number.length < 16 || !/^\d{2}\/\d{2}$/.test(expiry) || cvv.length < 3) {
            showToast('Please enter valid payment details.', 'error');
            return;
        }

        showToast('Payment completed successfully.', 'success');
        setTimeout(() => {
            window.location.href = 'booking-confirmation.html';
        }, 900);
    });
}
