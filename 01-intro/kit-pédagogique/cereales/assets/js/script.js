import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const storage = 'cereals_backup';

const app = {
    data() {
        return {
            cereals: [],
            search: '',
            selectedNutriscore: [],
            selectedCategory: 'tous',
            registeredCereals: []
        }
    },

    async mounted() {
        await this.loadData();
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
        async loadData() { // Charger les données sauvegardé
            const savedData = localStorage.getItem(storage); // vérifie si une sauvegarde existe

            if (savedData) {
                const confirmation = confirm('Une sauvegarde existe en ce moment, voulez-vous la charger ?');

                if (confirmation) {
                    try {
                        this.registeredCereals = JSON.parse(savedData);
                        this.cereals = [...this.registeredCereals];
                        return;
                    } catch (error) {
                        console.error('Erreur de la lecture de la sauvegarde', error);
                        alert('La sauvegarde est invalide !')
                    }
                } 
            }
            await this.fetchData();
        },

        async fetchData() {
            try {
                // Récupération du fichier JSON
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

        async saveData() {
            const savedData = localStorage.getItem(storage); // vérifie si une sauvegarde existe

            if (savedData) {
                const confirmation = confirm('Une sauvegarde existe déjà, voulez-vous la remplacer ?');

                if (!confirmation) return;
            }
            try {
                localStorage.setItem(storage, JSON.stringify(this.cereals));

                this.registeredCereals = JSON.parse(localStorage.getItem(storage));

                alert('Sauvegarde efféctuée avec succès !');
            } catch (error) {
                console.error('Erreur de sauvegarde', error);

                alert('Impossible de sauvegarder les données');
            }
        },

        async resetData() { // Réinitialisation
            const confirmation = confirm('Voulez-vous vraiment réinitialiser ?' + 'La sauvegarde sera supprimée');

            if (!confirmation) return;

            localStorage.removeItem(storage);

            this.search = '';
            this.selectedNutriscore = [];
            this.selectedCategory = 'tous';
            this.registeredCereals = [];

            await this.fetchData();

            alert('Les données ont été réinitialiser');
        },
        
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