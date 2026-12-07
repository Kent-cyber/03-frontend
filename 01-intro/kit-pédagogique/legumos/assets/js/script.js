import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const app = {
    data() {
        return {
            legumos: [],
            legumosSales: []
        }
    },

    async mounted() {
        await this.fetchData();
    },

    methods: {
        async fetchData() {
            try {
                const response = await fetch('./assets/json/legumos.json');
                const response2 = await fetch('./assets/json/legumos-sales.json');

                if (!response.ok) {
                    throw new Error('Erreur du chargement du JSON');
                }

                this.legumos = await response.json();
                this.legumosSales = await response2.json();

            } catch (error) {
                console.error('Erreur : ', error);
            }
        },

        getFresh(fresh) {
            if (fresh === 0) return 'non';

            return 'oui';
        }
    }
}

createApp(app).mount('#app');