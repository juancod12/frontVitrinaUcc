import { auth } from './auth.js';

function parseHash() {
    const hash = window.location.hash.replace('#', '') || 'home';
    return hash;
}

export function initRouter() {
    function handleRoute() {
        const page = parseHash();
        const store = document.querySelector('[x-data]')?.__x?.$store?.app;
        if (!store) return;

        store.currentPage = page;

        if (store.isAuthenticated && page !== 'login' && page !== 'register') {
            auth.getUser().then(user => {
                if (user) {
                    store.user = user;
                    localStorage.setItem('user', JSON.stringify(user));
                }
            }).catch(() => {});
        }

        store.loadDataForPage(page);

        window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}
