document.addEventListener('alpine:init', () => {
    Alpine.data('favoriteList', () => ({
        async removeFav(productId) {
            await this.$store.app.toggleFavorite(productId);
            await this.$store.app.loadFavorites();
        },

        async addToCart(productId) {
            await this.$store.app.addToCart(productId);
        },
    }));
});
