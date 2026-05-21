import { api } from './api.js';

export const auth = {
    async login(email, password) {
        const data = await api.post('/api/auth/login', { email, password });
        if (data && (data.token || data.access_token)) {
            localStorage.setItem('token', data.token || data.access_token);
            if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
            return data;
        }
        return null;
    },

    async register(name, email, password, password_confirmation, rol) {
        const data = await api.post('/api/auth/register', { name, email, password, password_confirmation, rol });
        if (data && (data.token || data.access_token)) {
            localStorage.setItem('token', data.token || data.access_token);
            if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
            return data;
        }
        return null;
    },

    async logout() {
        try {
            await api.post('/api/auth/logout', {});
        } catch (e) { /* ignore */ }
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    async getUser() {
        const data = await api.get('/api/auth/me');
        if (data && data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
            return data.user;
        }
        return null;
    },

    isAuthenticated() {
        return !!localStorage.getItem('token');
    },

    getStoredUser() {
        try {
            const u = localStorage.getItem('user');
            return u ? JSON.parse(u) : null;
        } catch { return null; }
    },
};
