document.addEventListener('alpine:init', () => {
    Alpine.data('productCard', () => ({
        get isAuth() { return this.$store.app.isAuthenticated; },

        isFavorite(productId) {
            return this.$store.app.favorites.some(f => f.id === productId);
        },

        async toggleFav(productId) {
            if (!this.isAuth) {
                this.$store.app.navigate('login');
                return;
            }
            await this.$store.app.toggleFavorite(productId);
        },

        async addToCart(productId) {
            if (!this.isAuth) {
                this.$store.app.navigate('login');
                return;
            }
            await this.$store.app.addToCart(productId);
        },

        navigateToProduct(slug) {
            this.$store.app.navigate(`productos/${slug}`);
        },
    }));
});
