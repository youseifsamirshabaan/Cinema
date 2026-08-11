import { initializeStorage, getUsers, saveUsers, setCurrentUser } from './storage.js';
import { showToast } from './notifications.js';

initializeStorage();

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        const users = getUsers();
        const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);

        if (!user) {
            showToast('Invalid email or password.', 'error');
            return;
        }

        const { password: removed, ...safeUser } = user;
        setCurrentUser(safeUser);
        showToast('Login successful. Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = email.toLowerCase() === 'admin@cinebook.com' ? '../pages/admin/dashboard.html' : '../index.html';
        }, 900);
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value.trim();
        const users = getUsers();

        if (!name || !email || !password) {
            showToast('Please fill in all fields.', 'warning');
            return;
        }

        if (users.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
            showToast('An account already exists with this email.', 'error');
            return;
        }

        const user = {
            id: `u${Date.now()}`,
            name,
            email,
            password,
            role: 'user',
            phone: '',
            dob: '',
            favorites: [],
            bookings: []
        };

        users.push(user);
        saveUsers(users);

        const { password: removed, ...safeUser } = user;
        setCurrentUser(safeUser);

        showToast('Account created successfully. Welcome!', 'success');
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 900);
    });
}
