import { movies } from './movies.js';
import { cinemas } from './cinemas.js';

export const demoUsers = [
    {
        id: 'u1',
        name: 'CineBook User',
        email: 'user@cinebook.com',
        password: 'user123',
        role: 'user',
        phone: '+1 555 0100',
        dob: '1994-05-17',
        favorites: ['m1', 'm2'],
        bookings: []
    },
    {
        id: 'u2',
        name: 'CineBook Admin',
        email: 'admin@cinebook.com',
        password: 'admin123',
        role: 'admin',
        phone: '+1 555 0200',
        dob: '1990-02-04',
        favorites: [],
        bookings: []
    }
];

export const seedData = {
    movies,
    cinemas,
    users: demoUsers,
    showtimes: [],
    bookings: []
};
