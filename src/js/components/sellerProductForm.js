document.addEventListener('alpine:init', () => {
    Alpine.data('sellerProductForm', () => ({
        imageUrl: null,
        fileName: '',
        product: {
            nombre: '',
            categoria_id: '',
            descripcion: '',
            precio: '',
            stock: 1,
            estado: 'activo',
        },
        categorySearch: '',
        categories: [],
        isEdit: false,
        editId: null,
        submitting: false,
        blocked: false,

        get filteredCategories() {
            return this.categories.filter(c =>
                c.nombre.toLowerCase().includes(this.categorySearch.toLowerCase())
            );
        },

        init() {
            this.categories = this.$store.app.categories;
            if (!this.categories.length) {
                this.$store.app.loadCategories().then(() => {
                    this.categories = this.$store.app.categories;
                });
            }
        },

        loadForEdit(productData) {
            this.isEdit = true;
            this.editId = productData.id;
            this.product.nombre = productData.nombre || '';
            this.product.categoria_id = productData.categoria_id || '';
            this.product.descripcion = productData.descripcion || '';
            this.product.precio = productData.precio || '';
            this.product.stock = productData.stock || 1;
            this.product.estado = productData.estado || 'activo';
            if (productData.imagen_principal) {
                this.imageUrl = productData.imagen_principal;
            }
        },

        handleImage(e) {
            const file = e.target.files[0];
            if (file) {
                this.fileName = file.name;
                const reader = new FileReader();
                reader.onload = (ev) => { this.imageUrl = ev.target.result; };
                reader.readAsDataURL(file);
            }
        },

        async submit() {
            this.submitting = true;
            const formData = new FormData();
            formData.append('nombre', this.product.nombre);
            formData.append('categoria_id', this.product.categoria_id);
            formData.append('descripcion', this.product.descripcion);
            formData.append('precio', this.product.precio);
            formData.append('stock', this.product.stock);
            formData.append('estado', this.product.estado);

            const fileInput = document.querySelector('#product-image-input');
            if (fileInput && fileInput.files[0]) {
                formData.append('imagen_principal', fileInput.files[0]);
            }

            const result = this.isEdit
                ? await this.$store.app.updateSellerProduct(this.editId, formData)
                : await this.$store.app.createSellerProduct(formData);

            this.submitting = false;
            if (result) {
                this.$store.app.navigate('panel-seller/productos');
            }
        },
    }));
});
