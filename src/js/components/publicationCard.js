document.addEventListener('alpine:init', () => {
    Alpine.data('publicationCard', () => ({
        get isAuth() { return this.$store.app.isAuthenticated; },

        async likePub(pubId, btn) {
            if (!this.isAuth) {
                this.$store.app.navigate('login');
                return;
            }
            btn.disabled = true;
            const data = await this.$store.app.likePublication(pubId);
            if (data) {
                const label = btn.querySelector('.like-count');
                const svg = btn.querySelector('svg');
                if (label) label.textContent = data.count;
                if (data.status === 'added') {
                    btn.classList.replace('text-gray-400', 'text-red-500');
                    if (svg) svg.classList.add('fill-current');
                } else {
                    btn.classList.replace('text-red-500', 'text-gray-400');
                    if (svg) svg.classList.remove('fill-current');
                }
            }
            btn.disabled = false;
        },
    }));
});
