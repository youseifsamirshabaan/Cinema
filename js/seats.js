import { initializeStorage, getCurrentUser } from './storage.js';
import { showToast } from './notifications.js';

initializeStorage();

const seatMap = document.getElementById('seat-map');
const summarySeats = document.getElementById('summary-seats');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total-price');
const checkoutButton = document.getElementById('checkout-button');

const ticketPrice = 12;
const bookingFee = 2;
const rows = ['A', 'B', 'C', 'D', 'E'];
const columns = 7;
const occupiedSeats = new Set(['A3', 'B6', 'C2']);
const vipSeats = new Set(['A1', 'A2', 'A7', 'B1', 'B7']);
const selectedSeats = new Set();

function buildSeatMap() {
    if (!seatMap) return;
    seatMap.innerHTML = '';
    rows.forEach((row) => {
        const rowEl = document.createElement('div');
        rowEl.className = 'seat-row';
        for (let index = 1; index <= columns; index += 1) {
            const seatId = `${row}${index}`;
            const seat = document.createElement('button');
            seat.type = 'button';
            seat.className = 'seat';
            seat.dataset.seat = seatId;
            seat.textContent = seatId;

            if (occupiedSeats.has(seatId)) {
                seat.classList.add('occupied');
                seat.disabled = true;
            } else if (vipSeats.has(seatId)) {
                seat.classList.add('vip');
            } else {
                seat.classList.add('available');
            }

            seat.addEventListener('click', () => toggleSeatSelection(seatId, seat));
            rowEl.appendChild(seat);
        }
        seatMap.appendChild(rowEl);
    });
}

function toggleSeatSelection(seatId, seatEl) {
    if (occupiedSeats.has(seatId)) {
        showToast('This seat is occupied.', 'warning');
        return;
    }

    if (selectedSeats.has(seatId)) {
        selectedSeats.delete(seatId);
        seatEl.classList.remove('selected');
    } else {
        selectedSeats.add(seatId);
        seatEl.classList.add('selected');
    }
    updateSummary();
}

function updateSummary() {
    const seats = Array.from(selectedSeats);
    summarySeats.textContent = seats.length ? seats.join(', ') : 'None';
    const subtotal = seats.length * ticketPrice;
    subtotalEl.textContent = `$${subtotal}`;
    const total = subtotal + bookingFee;
    totalEl.textContent = `$${total}`;
}

if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
        if (!selectedSeats.size) {
            showToast('Please select at least one seat before proceeding.', 'warning');
            return;
        }
        showToast('Seats selected, continuing to checkout.', 'success');
        setTimeout(() => {
            window.location.href = 'checkout.html';
        }, 700);
    });
}

buildSeatMap();
updateSummary();
