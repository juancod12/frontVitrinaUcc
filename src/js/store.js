import { api } from './api.js';

document.addEventListener('alpine:init', () => {
    Alpine.store('app', {
        currentPage: 'home',
        user: null,
        isAuthenticated: false,
        cartCount: 0,
        products: [],
        product: null,
        publications: [],
        publication: null,
        cart: { items: [] },
        cartTotal: 0,
        cartSubtotal: 0,
        cartShipping: 5000,
        orders: [],
        addresses: [],
        favorites: [],
        categories: [],
        sellerProducts: [],
        sellerPublications: [],
        sellerProfile: null,
        loading: false,
        error: null,
        success: null,
        toastMessage: null,
        toastType: 'success',
        pagination: { current: 1, last: 1, total: 0 },

        init() {
            this.isAuthenticated = !!localStorage.getItem('token');
            if (this.isAuthenticated) {
                this.user = this.getStoredUser();
            }
        },

        getStoredUser() {
            try {
                const u = localStorage.getItem('user');
                return u ? JSON.parse(u) : null;
            } catch { return null; }
        },

        toast(msg, type = 'success') {
            this.toastMessage = msg;
            this.toastType = type;
            setTimeout(() => { this.toastMessage = null; }, 4000);
        },

        navigate(page) {
            this.currentPage = page;
            window.location.hash = '#/#' + page;
            window.location.hash = '#' + page;
            window.scrollTo(0, 0);
            this.loadDataForPage(page);
        },

        async loadProducts(params = {}) {
            this.loading = true;
            try {
                const query = new URLSearchParams(params).toString();
                const data = await api.get(`/api/products${query ? '?' + query : ''}`);
                if (data) {
                    this.products = data.data || data.products || [];
                    if (data.meta) this.pagination = { current: data.meta.current_page, last: data.meta.last_page, total: data.meta.total };
                }
            } catch (e) { this.toast('Error al cargar productos', 'error'); }
            this.loading = false;
        },

        async loadProduct(slug) {
            this.loading = true;
            try {
                const data = await api.get(`/api/products/${slug}`);
                if (data) this.product = data.data || data.product || data;
            } catch (e) { this.toast('Error al cargar producto', 'error'); }
            this.loading = false;
        },

        async loadPublications(params = {}) {
            this.loading = true;
            try {
                const query = new URLSearchParams(params).toString();
                const data = await api.get(`/api/publications${query ? '?' + query : ''}`);
                if (data) {
                    this.publications = data.data || data.publications || [];
                    if (data.meta) this.pagination = { current: data.meta.current_page, last: data.meta.last_page, total: data.meta.total };
                }
            } catch (e) { this.toast('Error al cargar publicaciones', 'error'); }
            this.loading = false;
        },

        async loadCart() {
            try {
                const data = await api.get('/api/cart');
                if (data) {
                    this.cart = data.data || data.cart || { items: [] };
                    this.cartCount = this.cart.items ? this.cart.items.reduce((s, i) => s + (i.cantidad || i.quantity || 0), 0) : 0;
                    this.cartSubtotal = this.cart.items ? this.cart.items.reduce((s, i) => s + ((i.precio || i.price || 0) * (i.cantidad || i.quantity || 1)), 0) : 0;
                    this.cartTotal = this.cartSubtotal + this.cartShipping;
                }
            } catch (e) { /* silent */ }
        },

        async addToCart(productId, cantidad = 1) {
            try {
                const data = await api.post('/api/cart/items', { product_id: productId, cantidad });
                if (data) {
                    this.toast('Producto agregado al carrito');
                    await this.loadCart();
                }
            } catch (e) { this.toast('Error al agregar al carrito', 'error'); }
        },

        async removeFromCart(itemId) {
            try {
                await api.del(`/api/cart/items/${itemId}`);
                await this.loadCart();
                this.toast('Producto eliminado del carrito');
            } catch (e) { this.toast('Error al eliminar', 'error'); }
        },

        async updateCartItem(itemId, cantidad) {
            try {
                await api.patch(`/api/cart/items/${itemId}`, { cantidad });
                await this.loadCart();
            } catch (e) { this.toast('Error al actualizar', 'error'); }
        },

        async clearCart() {
            try {
                await api.del('/api/cart');
                await this.loadCart();
                this.toast('Carrito vaciado');
            } catch (e) { this.toast('Error al vaciar carrito', 'error'); }
        },

        async loadOrders(params = {}) {
            this.loading = true;
            try {
                const query = new URLSearchParams(params).toString();
                const data = await api.get(`/api/orders${query ? '?' + query : ''}`);
                if (data) this.orders = data.data || data.orders || [];
            } catch (e) { this.toast('Error al cargar pedidos', 'error'); }
            this.loading = false;
        },

        async placeOrder(data) {
            try {
                const result = await api.post('/api/checkout', data);
                if (result) {
                    this.toast('Pedido realizado con exito');
                    await this.loadCart();
                    this.navigate('mi-cuenta/pedidos');
                }
                return result;
            } catch (e) { this.toast('Error al realizar pedido', 'error'); return null; }
        },

        async loadFavorites() {
            this.loading = true;
            try {
                const data = await api.get('/api/favorites');
                if (data) this.favorites = data.data || data.favorites || [];
            } catch (e) { this.toast('Error al cargar favoritos', 'error'); }
            this.loading = false;
        },

        async toggleFavorite(productId) {
            try {
                const data = await api.post(`/api/favorites/${productId}`, {});
                if (data) {
                    this.toast(data.status === 'added' ? 'Agregado a favoritos' : 'Eliminado de favoritos');
                    await this.loadFavorites();
                }
                return data;
            } catch (e) { this.toast('Error al modificar favorito', 'error'); return null; }
        },

        async loadAddresses() {
            try {
                const data = await api.get('/api/addresses');
                if (data) this.addresses = data.data || data.addresses || [];
            } catch (e) { this.toast('Error al cargar direcciones', 'error'); }
        },

        async addAddress(addr) {
            try {
                await api.post('/api/addresses', addr);
                this.toast('Direccion guardada');
                await this.loadAddresses();
                return true;
            } catch (e) { this.toast('Error al guardar direccion', 'error'); return false; }
        },

        async deleteAddress(id) {
            try {
                await api.del(`/api/addresses/${id}`);
                this.toast('Direccion eliminada');
                await this.loadAddresses();
            } catch (e) { this.toast('Error al eliminar direccion', 'error'); }
        },

        async setPrimaryAddress(id) {
            try {
                await api.patch(`/api/addresses/${id}/principal`, {});
                this.toast('Direccion principal actualizada');
                await this.loadAddresses();
            } catch (e) { this.toast('Error al actualizar direccion', 'error'); }
        },

        async loadCategories() {
            try {
                const data = await api.get('/api/categories');
                if (data) this.categories = data.data || data.categories || [];
            } catch (e) { /* silent */ }
        },

        async loadSellerProducts() {
            this.loading = true;
            try {
                const data = await api.get('/api/seller/products');
                if (data) this.sellerProducts = data.data || data.products || [];
            } catch (e) { this.toast('Error al cargar productos', 'error'); }
            this.loading = false;
        },

        async createSellerProduct(productData) {
            try {
                const isFormData = productData instanceof FormData;
                const result = isFormData
                    ? await api.upload('/api/products', productData)
                    : await api.post('/api/products', productData);
                if (result) {
                    this.toast('Producto creado exitosamente');
                    return result;
                }
            } catch (e) { this.toast('Error al crear producto', 'error'); return null; }
        },

        async updateSellerProduct(id, productData) {
            try {
                const isFormData = productData instanceof FormData;
                const result = isFormData
                    ? await api.uploadPut(`/api/products/${id}`, productData)
                    : await api.put(`/api/products/${id}`, productData);
                if (result) {
                    this.toast('Producto actualizado exitosamente');
                    return result;
                }
            } catch (e) { this.toast('Error al actualizar producto', 'error'); return null; }
        },

        async createPublication(formData) {
            try {
                const isFormData = formData instanceof FormData;
                const result = isFormData
                    ? await api.upload('/api/publications', formData)
                    : await api.post('/api/publications', formData);
                if (result) {
                    this.toast('Publicacion creada exitosamente');
                    return result;
                }
            } catch (e) { this.toast('Error al crear publicacion', 'error'); return null; }
        },

        async updatePublication(id, formData) {
            try {
                const isFormData = formData instanceof FormData;
                const result = isFormData
                    ? await api.uploadPut(`/api/publications/${id}`, formData)
                    : await api.put(`/api/publications/${id}`, formData);
                if (result) {
                    this.toast('Publicacion actualizada');
                    return result;
                }
            } catch (e) { this.toast('Error al actualizar publicacion', 'error'); return null; }
        },

        async deletePublication(id) {
            try {
                await api.del(`/api/publications/${id}`);
                this.toast('Publicacion eliminada');
                await this.loadSellerPublications();
            } catch (e) { this.toast('Error al eliminar publicacion', 'error'); }
        },

        async deleteSellerProduct(id) {
            try {
                await api.del(`/api/products/${id}`);
                this.toast('Producto eliminado');
                await this.loadSellerProducts();
            } catch (e) { this.toast('Error al eliminar producto', 'error'); }
        },

        async loadSellerProduct(id) {
            this.loading = true;
            try {
                const data = await api.get(`/api/products/${id}`);
                if (data) return data.data || data.product || data;
            } catch (e) { this.toast('Error al cargar producto', 'error'); }
            this.loading = false;
            return null;
        },

        async loadSellerPublications() {
            this.loading = true;
            try {
                const uid = this.user?.id || '';
                const data = await api.get(`/api/publications?user_id=${uid}`);
                if (data) this.sellerPublications = data.data || data.publications || [];
            } catch (e) { this.toast('Error al cargar publicaciones', 'error'); }
            this.loading = false;
        },

        async loadSellerProfile() {
            try {
                const data = await api.get('/api/seller/business');
                if (data) this.sellerProfile = data.data || data.profile || data;
            } catch (e) { /* silent */ }
        },

        async saveSellerProfile(profileData) {
            try {
                const isFormData = profileData instanceof FormData;
                const result = isFormData
                    ? await api.uploadPut('/api/seller/business', profileData)
                    : await api.put('/api/seller/business', profileData);
                if (result) {
                    this.toast('Perfil de negocio actualizado');
                    await this.loadSellerProfile();
                }
                return result;
            } catch (e) { this.toast('Error al guardar perfil', 'error'); return null; }
        },

        async likePublication(pubId) {
            try {
                const data = await api.post(`/api/publications/${pubId}/like`, {});
                return data;
            } catch (e) { return null; }
        },

        async commentPublication(pubId, contenido, estrellas) {
            try {
                const data = await api.post(`/api/publications/${pubId}/comment`, { contenido, estrellas });
                return data;
            } catch (e) { this.toast('Error al comentar', 'error'); return null; }
        },

        async updateProfile(userData) {
            try {
                const result = await api.patch('/api/auth/me', userData);
                if (result) {
                    this.toast('Perfil actualizado');
                    const user = await this.fetchUser();
                    if (user) {
                        this.user = user;
                        localStorage.setItem('user', JSON.stringify(user));
                    }
                }
                return result;
            } catch (e) { this.toast('Error al actualizar perfil', 'error'); return null; }
        },

        async updatePassword(data) {
            try {
                const result = await api.patch('/api/user/password', data);
                if (result) this.toast('Contrasena actualizada');
                return result;
            } catch (e) { this.toast('Error al cambiar contrasena', 'error'); return null; }
        },

        async deleteAccount(password) {
            try {
                const result = await api.del('/api/user/account', { password });
                if (result) {
                    this.toast('Cuenta eliminada');
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    this.isAuthenticated = false;
                    this.user = null;
                    this.navigate('home');
                }
                return result;
            } catch (e) { this.toast('Error al eliminar cuenta', 'error'); return null; }
        },

        async fetchUser() {
            const data = await api.get('/api/auth/me');
            if (data && data.user) return data.user;
            return null;
        },

        async loadDataForPage(page) {
            switch (page) {
                case 'productos':
                    await this.loadCategories();
                    await this.loadProducts();
                    break;
                case 'dashboard':
                    await this.loadPublications();
                    break;
                case 'mi-cuenta':
                    if (this.isAuthenticated) {
                        await this.loadCart();
                        await this.loadOrders();
                    }
                    break;
                case 'mi-cuenta/carrito':
                    if (this.isAuthenticated) await this.loadCart();
                    break;
                case 'mi-cuenta/pedidos':
                    if (this.isAuthenticated) await this.loadOrders();
                    break;
                case 'mi-cuenta/favoritos':
                    if (this.isAuthenticated) await this.loadFavorites();
                    break;
                case 'mi-cuenta/direcciones':
                    if (this.isAuthenticated) await this.loadAddresses();
                    break;
                case 'panel-seller':
                case 'panel-seller/productos':
                    if (this.isAuthenticated) await this.loadSellerProducts();
                    break;
                case 'panel-seller/publicaciones':
                    if (this.isAuthenticated) await this.loadSellerPublications();
                    break;
                case 'panel-seller/negocio':
                    if (this.isAuthenticated) await this.loadSellerProfile();
                    break;
            }
        },
    });
});
