import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const app = {
    data() {
        return {
            legumos: [],
            legumosSales: [],
            newLegumo: {
                Name: '',
                Variety: '',
                PrimaryColor: '',
                LifeTime: 0,
                Fresh: 0,
                Price: 0
            },
            newSale: {
                SaleDate: '',
                SaleWeight: 0,
                SaleUnitPrice: 0,
                SaleActive: 1,
                VegetableId: 0
            }
        }
    },

    async mounted() {
        await this.fetchData();
    },

    computed: {
        displayedSales() {
            return this.legumosSales.slice(0, 20);
        }
    },

    methods: {
        async fetchData() {
            try {
                const response = await fetch('./assets/json/legumos.json');
                const response2 = await fetch('./assets/json/legumos-sales.json');

                if (!response.ok || !response2.ok) {
                    throw new Error('Erreur du chargement du JSON');
                }

                // this.legumos = await response.json();
                // this.legumosSales = await response2.json();

                const jsonLegumos = await response.json();
                const jsonSales = await response2.json();

                const saveLegumos = JSON.parse(localStorage.getItem('legumos')) || [];
                const saveSales = JSON.parse(localStorage.getItem('legumosSales')) || [];

                this.legumos = [...jsonLegumos, ...saveLegumos];
                this.legumosSales = [...saveSales, ...jsonSales];

            } catch (error) {
                console.error('Erreur : ', error);
            }
        },

        getFresh(fresh) {
            if (fresh === 0) return 'non';

            return 'oui';
        },

        addLegumo() {
            // Créer une nouvelle Id
            // La méthode map() permet de créer un nouveau tableau avec un nouveau numéro après le tableau
            // La méthode statique Math.max() retourne le plus grand des nombres en paramètres
            const newId = Math.max(0, ...this.legumos.map(l => Number(l.Id) || 0)) + 1;

            // L'Id est implémenter dans la variable au début
            const legumo = {
                Id: newId,
                ...this.newLegumo
            }

            this.legumos.push(legumo);

            const saveData = JSON.parse(localStorage.getItem('legumos')) || [];

            saveData.push(legumo);

            localStorage.setItem('legumos', JSON.stringify(saveData));

            // Reset
            this.newLegumo = {
                Name: '',
                Variety: '',
                PrimaryColor: '',
                LifeTime: 0,
                Fresh: 0,
                Price: 0
            }
        },

        addSale() {
            const newId = Math.max(0, ...this.legumosSales.map(s => Number(s.SaleId) || 0)) + 1;

            const sale = {
                SaleId: newId,
                ...this.newSale
            }

            this.legumosSales.push(sale);

            const saveData = JSON.parse(localStorage.getItem('legumosSales')) || [];

            saveData.push(sale);

            localStorage.setItem('legumosSales', JSON.stringify(saveData));

            this.newSale = {
                SaleDate: '',
                SaleWeight: 0,
                SaleUnitPrice: 0,
                SaleActive: 1,
                VegetableId: 0
            }
        },

        clearData() {
            if (confirm('Voulez-vous supprimer les données sauvegardées ?')) {
                localStorage.removeItem('legumos');
                localStorage.removeItem('legumosSales');

                this.fetchData();
            }
        }
    }
}

createApp(app).mount('#app');