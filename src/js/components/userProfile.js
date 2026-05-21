document.addEventListener('alpine:init', () => {
    Alpine.data('userProfile', () => ({
        tab: 'info',
        name: '',
        email: '',
        telefono: '',
        ciudad: '',
        current_password: '',
        password: '',
        password_confirmation: '',
        confirmDelete: false,
        deletePassword: '',
        emailError: null,
        nameError: null,
        submitting: false,

        init() {
            const user = this.$store.app.user || this.$store.app.getStoredUser();
            if (user) {
                this.name = user.name || '';
                this.email = user.email || '';
                this.telefono = user.telefono || '';
                this.ciudad = user.ciudad || '';
            }
        },

        async updateInfo() {
            this.submitting = true;
            this.nameError = null;
            this.emailError = null;
            const result = await this.$store.app.updateProfile({
                name: this.name,
                email: this.email,
                telefono: this.telefono,
                ciudad: this.ciudad,
            });
            this.submitting = false;
            if (!result) {
                if (result?.errors) {
                    this.nameError = result.errors.name?.[0];
                    this.emailError = result.errors.email?.[0];
                }
            }
        },

        async updatePassword() {
            this.submitting = true;
            await this.$store.app.updatePassword({
                current_password: this.current_password,
                password: this.password,
                password_confirmation: this.password_confirmation,
            });
            this.current_password = '';
            this.password = '';
            this.password_confirmation = '';
            this.submitting = false;
        },

        async deleteAccount() {
            if (!this.deletePassword) return;
            this.submitting = true;
            await this.$store.app.deleteAccount(this.deletePassword);
            this.submitting = false;
        },
    }));
});
