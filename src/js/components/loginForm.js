document.addEventListener('alpine:init', () => {
    Alpine.data('loginForm', () => ({
        email: '',
        password: '',
        submitting: false,
        error: null,

        async submit() {
            this.submitting = true;
            this.error = null;
            const { auth } = await import('../auth.js');
            const data = await auth.login(this.email, this.password);
            if (data && (data.token || data.access_token)) {
                const store = this.$store.app;
                store.isAuthenticated = true;
                store.user = data.user || auth.getStoredUser();
                await store.loadCart();
                const rol = store.user?.rol || 'comprador';
                if (rol === 'emprendedor') {
                    store.navigate('panel-seller');
                } else {
                    store.navigate('dashboard');
                }
            } else {
                this.error = data?.message || 'Credenciales invalidas';
            }
            this.submitting = false;
        },
    }));

    Alpine.data('registerForm', () => ({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        rol: 'comprador',
        submitting: false,
        error: null,

        async submit() {
            this.submitting = true;
            this.error = null;
            if (this.password !== this.password_confirmation) {
                this.error = 'Las contrasenas no coinciden';
                this.submitting = false;
                return;
            }
            const { auth } = await import('../auth.js');
            const data = await auth.register(this.name, this.email, this.password, this.password_confirmation, this.rol);
            if (data && (data.token || data.access_token)) {
                const store = this.$store.app;
                store.isAuthenticated = true;
                store.user = data.user || auth.getStoredUser();
                await store.loadCart();
                if (this.rol === 'emprendedor') {
                    store.navigate('panel-seller');
                } else {
                    store.navigate('dashboard');
                }
            } else {
                this.error = data?.message || 'Error al registrarse';
            }
            this.submitting = false;
        },
    }));
});
