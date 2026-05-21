document.addEventListener('alpine:init', () => {
    Alpine.data('commentSection', () => ({
        open: false,
        stars: 0,
        commentText: '',
        submitting: false,

        get isAuth() { return this.$store.app.isAuthenticated; },

        async submitComment(pubId) {
            if (!this.isAuth) {
                this.$store.app.navigate('login');
                return;
            }
            if (!this.commentText.trim()) return;
            this.submitting = true;
            const data = await this.$store.app.commentPublication(pubId, this.commentText, this.stars);
            this.submitting = false;
            if (data) {
                this.commentText = '';
                this.stars = 0;
                await this.$store.app.loadPublications();
            }
        },
    }));
});
