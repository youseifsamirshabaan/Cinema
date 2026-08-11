import { initializeStorage, getCinemas } from './storage.js';
import { showToast } from './notifications.js';

initializeStorage();
const cinemaList = document.getElementById('cinema-list');
const cinemas = getCinemas();

function createCinemaCard(cinema) {
    const card = document.createElement('article');
    card.className = 'cinema-card';
    card.innerHTML = `
        <div class="cinema-card-body">
            <h3>${cinema.name}</h3>
            <p>${cinema.address}</p>
            <div class="cinema-tags">
                <span>${cinema.screens} Screens</span>
                ${cinema.facilities.slice(0, 3).map((facility) => `<span>${facility}</span>`).join('')}
            </div>
        </div>
        <button class="btn btn-ghost btn-small">View movies</button>
    `;
    card.querySelector('button').addEventListener('click', () => {
        showToast(`${cinema.name} details available soon`, 'warning');
    });
    return card;
}

if (cinemaList) {
    cinemaList.innerHTML = cinemas.map((cinema) => createCinemaCard(cinema).outerHTML).join('');
}
