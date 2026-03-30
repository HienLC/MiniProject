import { STORAGE_TOKEN_KEY, STORAGE_USER_KEY } from './constants';

export const saveToken = (token) => {
    localStorage.setItem(STORAGE_TOKEN_KEY, token);
};

export const getToken = () => {
    return localStorage.getItem(STORAGE_TOKEN_KEY) || '';
};

export const saveUser = (user) => {
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
};

export const getUser = () => {
    const raw = localStorage.getItem(STORAGE_USER_KEY);
    return raw ? JSON.parse(raw) : null;
};

export const updateStoredUser = (partialUser) => {
    const currentUser = getUser() || {};
    const nextUser = {
        ...currentUser,
        ...partialUser,
    };

    saveUser(nextUser);
    return nextUser;
};

export const clearAuth = () => {
    localStorage.removeItem(STORAGE_TOKEN_KEY);
    localStorage.removeItem(STORAGE_USER_KEY);
};