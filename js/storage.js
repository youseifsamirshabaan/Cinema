import { seedData } from '../data/seed.js';

const STORAGE_KEYS = {
    users: 'cinebook_users',
    currentUser: 'cinebook_current_user',
    favorites: 'cinebook_favorites',
    bookings: 'cinebook_bookings',
    movies: 'cinebook_movies',
    cinemas: 'cinebook_cinemas',
    showtimes: 'cinebook_showtimes'
};

function read(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function initializeStorage() {
    if (!read(STORAGE_KEYS.users)) {
        write(STORAGE_KEYS.users, seedData.users);
    }
    if (!read(STORAGE_KEYS.movies)) {
        write(STORAGE_KEYS.movies, seedData.movies);
    }
    if (!read(STORAGE_KEYS.cinemas)) {
        write(STORAGE_KEYS.cinemas, seedData.cinemas);
    }
    if (!read(STORAGE_KEYS.showtimes)) {
        write(STORAGE_KEYS.showtimes, seedData.showtimes);
    }
    if (!read(STORAGE_KEYS.bookings)) {
        write(STORAGE_KEYS.bookings, seedData.bookings);
    }
}

export function getUsers() {
    return read(STORAGE_KEYS.users) || [];
}

export function saveUsers(users) {
    write(STORAGE_KEYS.users, users);
}

export function getCurrentUser() {
    return read(STORAGE_KEYS.currentUser);
}

export function setCurrentUser(user) {
    write(STORAGE_KEYS.currentUser, user);
}

export function clearCurrentUser() {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
}

export function getMovies() {
    return read(STORAGE_KEYS.movies) || [];
}

export function getCinemas() {
    return read(STORAGE_KEYS.cinemas) || [];
}

export function getShowtimes() {
    return read(STORAGE_KEYS.showtimes) || [];
}

export function getBookings() {
    return read(STORAGE_KEYS.bookings) || [];
}

export function saveBookings(bookings) {
    write(STORAGE_KEYS.bookings, bookings);
}

export function getFavorites(email) {
    const favorites = read(STORAGE_KEYS.favorites) || {};
    return favorites[email] || [];
}

export function setFavorites(email, movieIds) {
    const favorites = read(STORAGE_KEYS.favorites) || {};
    favorites[email] = movieIds;
    write(STORAGE_KEYS.favorites, favorites);
}
