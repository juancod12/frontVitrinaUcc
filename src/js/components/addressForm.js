document.addEventListener('alpine:init', () => {
    Alpine.data('addressForm', () => ({
        modalAgregar: false,
        nuevaDireccion: { direccion: '', ciudad: '', departamento: '', principal: false },
        submitting: false,

        async saveAddress() {
            if (!this.nuevaDireccion.direccion || !this.nuevaDireccion.ciudad || !this.nuevaDireccion.departamento) {
                this.$store.app.toast('Completa todos los campos', 'error');
                return;
            }
            this.submitting = true;
            const ok = await this.$store.app.addAddress(this.nuevaDireccion);
            this.submitting = false;
            if (ok) {
                this.nuevaDireccion = { direccion: '', ciudad: '', departamento: '', principal: false };
                this.modalAgregar = false;
            }
        },

        async deleteAddr(id) {
            if (confirm('Eliminar esta direccion?')) {
                await this.$store.app.deleteAddress(id);
            }
        },

        async setPrimary(id) {
            await this.$store.app.setPrimaryAddress(id);
        },
    }));
});
