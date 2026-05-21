document.addEventListener('alpine:init', () => {
    Alpine.data('sellerBusinessForm', () => ({
        editing: false,
        profile: {
            nombre_negocio: '',
            descripcion: '',
            telefono: '',
            correo_contacto: '',
            sitio_web: '',
        },
        logoUrl: null,
        bannerUrl: null,
        submitting: false,

        init() {
            this.loadProfile();
        },

        async loadProfile() {
            await this.$store.app.loadSellerProfile();
            const p = this.$store.app.sellerProfile;
            if (p && p.nombre_negocio) {
                this.editing = false;
                this.profile.nombre_negocio = p.nombre_negocio || '';
                this.profile.descripcion = p.descripcion || '';
                this.profile.telefono = p.telefono || '';
                this.profile.correo_contacto = p.correo_contacto || '';
                this.profile.sitio_web = p.sitio_web || '';
                this.logoUrl = p.logo || null;
                this.bannerUrl = p.banner || null;
            } else {
                this.editing = true;
            }
        },

        async saveProfile() {
            this.submitting = true;
            const formData = new FormData();
            formData.append('nombre_negocio', this.profile.nombre_negocio);
            formData.append('descripcion', this.profile.descripcion);
            formData.append('telefono', this.profile.telefono);
            formData.append('correo_contacto', this.profile.correo_contacto);
            formData.append('sitio_web', this.profile.sitio_web);

            const logoInput = document.querySelector('#business-logo-input');
            const bannerInput = document.querySelector('#business-banner-input');
            if (logoInput && logoInput.files[0]) formData.append('logo', logoInput.files[0]);
            if (bannerInput && bannerInput.files[0]) formData.append('banner', bannerInput.files[0]);

            const result = await this.$store.app.saveSellerProfile(formData);
            this.submitting = false;
            if (result) this.editing = false;
        },
    }));
});
