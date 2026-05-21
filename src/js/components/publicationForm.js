document.addEventListener('alpine:init', () => {
    Alpine.data('publicationForm', () => ({
        pub: {
            titulo: '',
            contenido: '',
            seccion: '',
            estado: 'activo',
        },
        previewUrl: null,
        previewType: null,
        isEdit: false,
        editId: null,
        submitting: false,

        loadForEdit(data) {
            this.isEdit = true;
            this.editId = data.id;
            this.pub.titulo = data.titulo || '';
            this.pub.contenido = data.contenido || '';
            this.pub.seccion = data.seccion || '';
            this.pub.estado = data.estado || 'activo';
            if (data.multimedia) this.previewUrl = data.multimedia;
        },

        handleFile(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onloadend = () => {
                this.previewUrl = reader.result;
                this.previewType = file.type.includes('video') ? 'video' : 'image';
            };
            reader.readAsDataURL(file);
        },

        async submit() {
            this.submitting = true;
            const formData = new FormData();
            formData.append('titulo', this.pub.titulo);
            formData.append('contenido', this.pub.contenido);
            formData.append('seccion', this.pub.seccion);
            formData.append('estado', this.pub.estado);

            const fileInput = document.querySelector('#pub-multimedia-input');
            if (fileInput && fileInput.files[0]) {
                formData.append('multimedia', fileInput.files[0]);
            }

            const result = this.isEdit
                ? await this.$store.app.updatePublication(this.editId, formData)
                : await this.$store.app.createPublication(formData);

            this.submitting = false;
            if (result) {
                this.$store.app.navigate('panel-seller/publicaciones');
            }
        },
    }));
});
