"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = getUsers;
exports.findUserByEmail = findUserByEmail;
exports.findUserById = findUserById;
exports.addUser = addUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
let users = [];
function generateId() {
    return (Date.now().toString(36) +
        Math.random().toString(36).substring(2, 10));
}
function getUsers() {
    return users;
}
function findUserByEmail(email) {
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}
function findUserById(id) {
    return users.find((u) => u.id === id);
}
function addUser(input) {
    const user = {
        id: generateId(),
        name: input.name.trim(),
        email: input.email.trim(),
        password: input.password,
        avatarUrl: null
    };
    users.push(user);
    return user;
}
function updateUser(user) {
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
        users[idx] = user;
    }
    return user;
}
function deleteUser(id) {
    const before = users.length;
    users = users.filter((u) => u.id !== id);
    return users.length < before;
}
