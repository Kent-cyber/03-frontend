import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const app = {
    data() {
        return {
            cereals: [],
            search: '',
            selectedNutriscore: [],
            selectedCategory: 'tous'
        }
    },

    async mounted() {
        try {
            const response = await fetch('./assets/js/cereals.json');

            if (!response.ok) {
                throw new Error('Erreur du chargement du JSON');
            }

            const json = await response.json();

            this.cereals = json.data;
        } catch (error) {
            console.error('Erreur : ', error);
        }
    },

    computed: {
        // Filtres et recherche
        filteredCereals() {
            return this.cereals.filter(cereal => {

                // Recherche par nom
                const searchMatch = cereal.name.toLowerCase().includes(this.search.toLowerCase());

                // Recherche par nutriscore
                const nutriscore = this.getNutriscore(cereal.rating);

                const nutriscoreMatch = this.selectedNutriscore.length === 0 || this.selectedNutriscore.includes(nutriscore);

                // Recherche par catégorie
                let categoryMatch = true;

                if (this.selectedCategory === 'sans sucre') {
                    categoryMatch = cereal.sugars < 1;
                } else if (this.selectedCategory === 'pauvre en sel') {
                    categoryMatch = cereal.sodium < 50;
                } else if (this.selectedCategory === 'boost') {
                    categoryMatch = cereal.vitamins >= 25 && cereal.fiber >= 10;
                }

                // Retourne la combinaison des critères
                return searchMatch && nutriscoreMatch && categoryMatch;
            });
        },

        // Retourne le total des éléments du tableau
        cerealsCount() {
            return this.filteredCereals.length;
        },

        // Calcul moyenne calories
        averageCalories() {
            if (this.cerealsCount === 0) return 0;

            const total = this.filteredCereals.reduce((sum, cereal) => {
                return sum + cereal.calories;
            }, 0);

            return (total / this.cerealsCount).toFixed(0);
        }
    },

    // Les évènements
    methods: {
        removeCereal(id) {
            this.cereals = this.cereals.filter(cereal => cereal.id !== id);
        },

        getNutriscore(rating) {
            const score = parseFloat(rating);

            if (score > 80) return 'A';
            if (score >= 70) return 'B';
            if (score >= 55) return 'C';
            if (score >= 35) return 'D';

            return 'E';
        }
    }
}

createApp(app).mount('#app');