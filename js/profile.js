import { initializeStorage, getCurrentUser, getUsers, saveUsers, setCurrentUser } from './storage.js';
import { showToast } from './notifications.js';

initializeStorage();

const nameDisplay = document.getElementById('profile-name');
const emailDisplay = document.getElementById('profile-email');
const phoneDisplay = document.getElementById('profile-phone');
const dobDisplay = document.getElementById('profile-dob');
const genresDisplay = document.getElementById('profile-genres');
const form = document.getElementById('profile-form');

const nameInput = document.getElementById('profile-name-input');
const phoneInput = document.getElementById('profile-phone-input');
const dobInput = document.getElementById('profile-dob-input');
const genresInput = document.getElementById('profile-genres-input');

const currentUser = getCurrentUser();

if (!currentUser) {
    window.location.href = 'login.html';
}

if (currentUser) {
    nameDisplay.textContent = currentUser.name;
    emailDisplay.textContent = currentUser.email;
    phoneDisplay.textContent = currentUser.phone || 'Not set';
    dobDisplay.textContent = currentUser.dob || 'Not set';
    genresDisplay.textContent = currentUser.favoriteGenres || 'None';

    nameInput.value = currentUser.name || '';
    phoneInput.value = currentUser.phone || '';
    dobInput.value = currentUser.dob || '';
    genresInput.value = currentUser.favoriteGenres || '';
}

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const users = getUsers();
        const userIndex = users.findIndex((item) => item.email === currentUser.email);

        const updatedUser = {
            ...currentUser,
            name: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            dob: dobInput.value,
            favoriteGenres: genresInput.value.trim()
        };

        if (userIndex >= 0) {
            users[userIndex] = {
                ...users[userIndex],
                ...updatedUser
            };
            saveUsers(users);
            setCurrentUser(updatedUser);
            showToast('Profile updated successfully.', 'success');
        }
    });
}
