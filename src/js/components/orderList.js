document.addEventListener('alpine:init', () => {
    Alpine.data('orderList', () => ({
        filtro: 'todos',

        get filteredOrders() {
            if (this.filtro === 'todos') return this.$store.app.orders;
            return this.$store.app.orders.filter(o => o.estado === this.filtro);
        },

        estadoClases(estado) {
            const map = {
                pendiente: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-400', icon: '⏳' },
                en_proceso: { bg: 'bg-sky-100', text: 'text-sky-700', dot: 'bg-sky-400', icon: '🚚' },
                entregado: { bg: 'bg-lime-100', text: 'text-lime-700', dot: 'bg-lime-400', icon: '✅' },
                cancelado: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-400', icon: '❌' },
            };
            return map[estado] || { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400', icon: '📦' };
        },
    }));
});
