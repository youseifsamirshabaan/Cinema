import { initializeStorage, getMovies } from './storage.js';

initializeStorage();

const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id');
const movie = getMovies().find((item) => item.id === movieId) || getMovies()[0];

const detailHero = document.querySelector('.detail-hero');

if (movie && detailHero) {
    const badge = detailHero.querySelector('.badge');
    const titleEl = detailHero.querySelector('h1');
    const tags = detailHero.querySelector('.detail-tags');
    const description = detailHero.querySelector('p');

    badge.textContent = movie.status;
    titleEl.textContent = movie.title;
    tags.innerHTML = `<span>${movie.ageRating}</span><span>${movie.duration}</span><span>${movie.language}</span>`;
    description.textContent = movie.description;
}
