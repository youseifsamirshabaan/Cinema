import { initializeStorage, getMovies } from './storage.js';
import { showToast } from './notifications.js';

initializeStorage();

const movieGrid = document.getElementById('movie-grid');
const searchInput = document.getElementById('movie-search');
const genreFilter = document.getElementById('genre-filter');
const languageFilter = document.getElementById('language-filter');
const statusFilter = document.getElementById('status-filter');
const sortFilter = document.getElementById('sort-filter');
const loadMoreButton = document.getElementById('load-more-movies');

let movies = getMovies();
let visibleCount = 6;

function createMovieCard(movie) {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.innerHTML = `
        <div class="movie-poster placeholder-poster"></div>
        <div class="movie-body">
            <div class="movie-card-header">
                <span class="badge">${movie.status}</span>
                <span class="rating">★ ${movie.rating}</span>
            </div>
            <h3>${movie.title}</h3>
            <p>${movie.genre} · ${movie.ageRating}</p>
            <p class="movie-description">${movie.description}</p>
            <div class="movie-card-footer">
                <span>${movie.releaseDate}</span>
                <a href="movie-details.html?id=${movie.id}" class="btn btn-ghost btn-small">Details</a>
            </div>
        </div>
    `;
    return card;
}

function filterMovies() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const genre = genreFilter.value;
    const language = languageFilter.value;
    const status = statusFilter.value;
    const sortBy = sortFilter.value;

    let filtered = movies.filter((movie) => {
        const text = `${movie.title} ${movie.genre} ${movie.director} ${movie.cast.join(' ')}`.toLowerCase();
        const matchSearch = !searchTerm || text.includes(searchTerm);
        const matchGenre = !genre || movie.genre === genre;
        const matchLanguage = !language || movie.language === language;
        const matchStatus = !status || movie.status === status;
        return matchSearch && matchGenre && matchLanguage && matchStatus;
    });

    if (sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'releaseDate') {
        filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
    }

    return filtered;
}

function renderMovies() {
    const filtered = filterMovies();
    movieGrid.innerHTML = '';

    if (!filtered.length) {
        movieGrid.innerHTML = '<div class="empty-state"><h3>No movies found</h3><p>Try another search or filter to discover films.</p></div>';
        loadMoreButton.style.display = 'none';
        return;
    }

    const moviesToShow = filtered.slice(0, visibleCount);
    moviesToShow.forEach((movie) => movieGrid.appendChild(createMovieCard(movie)));

    loadMoreButton.style.display = filtered.length > visibleCount ? 'inline-flex' : 'none';
}

if (searchInput) {
    [searchInput, genreFilter, languageFilter, statusFilter, sortFilter].forEach((input) => {
        input.addEventListener('input', () => {
            visibleCount = 6;
            renderMovies();
        });
    });
}

if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
        visibleCount += 6;
        renderMovies();
    });
}

renderMovies();
