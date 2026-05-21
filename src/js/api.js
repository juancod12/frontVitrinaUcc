const GATEWAY_URL = import.meta.env.VITE_GATEWAY_URL || 'http://localhost:8080';

function getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
}

async function handleResponse(res) {
    if (res.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.hash = '#login';
        window.location.reload();
        return null;
    }
    const text = await res.text();
    try { return JSON.parse(text); } catch { return text; }
}

export const api = {
    async get(path) {
        const res = await fetch(`${GATEWAY_URL}${path}`, { headers: getHeaders() });
        return handleResponse(res);
    },
    async post(path, data) {
        const res = await fetch(`${GATEWAY_URL}${path}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        return handleResponse(res);
    },
    async put(path, data) {
        const res = await fetch(`${GATEWAY_URL}${path}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        return handleResponse(res);
    },
    async patch(path, data) {
        const res = await fetch(`${GATEWAY_URL}${path}`, {
            method: 'PATCH',
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        return handleResponse(res);
    },
    async del(path) {
        const res = await fetch(`${GATEWAY_URL}${path}`, {
            method: 'DELETE',
            headers: getHeaders(),
        });
        return handleResponse(res);
    },
    async upload(path, formData) {
        const headers = {};
        const token = localStorage.getItem('token');
        if (token) headers['Authorization'] = `Bearer ${token}`;
        const res = await fetch(`${GATEWAY_URL}${path}`, {
            method: 'POST',
            headers,
            body: formData,
        });
        return handleResponse(res);
    },
    async uploadPut(path, formData) {
        const headers = {};
        const token = localStorage.getItem('token');
        if (token) headers['Authorization'] = `Bearer ${token}`;
        const res = await fetch(`${GATEWAY_URL}${path}`, {
            method: 'PUT',
            headers,
            body: formData,
        });
        return handleResponse(res);
    },
};
