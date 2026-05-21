document.addEventListener('alpine:init', () => {
    Alpine.data('checkoutForm', () => ({
        metodoPago: '',
        direccionEntrega: '',
        direccionManual: '',

        init() {
            this.$store.app.loadAddresses();
            this.$store.app.loadCart();
        },

        formatCard(e) {
            let val = e.target.value.replace(/\D/g, '').slice(0, 16);
            e.target.value = val.match(/.{1,4}/g)?.join(' ') ?? val;
        },

        async placeOrder() {
            if (!this.metodoPago) {
                this.$store.app.toast('Selecciona un metodo de pago', 'error');
                return;
            }
            const addr = this.direccionEntrega || this.direccionManual;
            if (!addr) {
                this.$store.app.toast('Ingresa una direccion de entrega', 'error');
                return;
            }
            const result = await this.$store.app.placeOrder({
                direccion_entrega: addr,
                metodo_pago: this.metodoPago,
            });
            if (result) this.$store.app.navigate('mi-cuenta/pedidos');
        },
    }));
});
