document.addEventListener('alpine:init', () => {
    Alpine.data('navbar', () => ({
        open: false,
        openAccount: false,

        get isAuth() {
            return this.$store.app.isAuthenticated;
        },

        get user() {
            return this.$store.app.user;
        },

        get cartCount() {
            return this.$store.app.cartCount;
        },

        get userInitial() {
            return this.user ? this.user.name?.charAt(0).toUpperCase() : '?';
        },

        get userRol() {
            return this.user?.rol || 'comprador';
        },

        navigate(page) {
            this.open = false;
            this.openAccount = false;
            this.$store.app.navigate(page);
        },

        async logout() {
            const { auth } = await import('../auth.js');
            await auth.logout();
            this.$store.app.isAuthenticated = false;
            this.$store.app.user = null;
            this.$store.app.cartCount = 0;
            this.$store.app.navigate('home');
        },

        isCurrentPage(page) {
            return this.$store.app.currentPage === page;
        },
    }));
});
