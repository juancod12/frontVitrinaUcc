document.addEventListener('alpine:init', () => {
    Alpine.data('cartItem', () => ({
        async increment(itemId, currentQty) {
            await this.$store.app.updateCartItem(itemId, currentQty + 1);
        },

        async decrement(itemId, currentQty) {
            if (currentQty > 1) {
                await this.$store.app.updateCartItem(itemId, currentQty - 1);
            }
        },

        async remove(itemId) {
            await this.$store.app.removeFromCart(itemId);
        },
    }));
});
