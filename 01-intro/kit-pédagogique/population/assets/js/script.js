import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const app = {

    data() {
        return {
            annee: [],
            population: [],
            naissances: [],
            charts: []
        }
    },

    async mounted() {
        await this.fetchData();
        this.createCharts();
    },

    computed: {
        differencePopulation() {
            return this.population.map((population, index )=> {
                if (index === 0) return 0;
                return population - this.population[index - 1]
            })
        }
    },

    methods: {

        async fetchData() {
            try {
                const response = await fetch('./assets/json/fr_population.json');

                if (!response.ok) {
                    throw new Error(`Erreur de chargement : ${response.status}`);
                }

                const json = await response.json();

                for (let i = 0; i < json.length; i++) {
                    this.annee.push(json[i].annee);
                    this.population.push(json[i].population);
                    this.naissances.push(json[i].naissances);
                }

            } catch (error) {
                console.error('Erreur : ', error);
            }
        },

        createCharts() {
            const populationChart = new Chart(this.$refs.population, {
                data: {
                    labels: this.annee,
                    datasets: [{
                        type: 'bar',
                        label: "Nombre d'habitants en France",
                        data: this.population,
                        borderWidth: 1
                    }, {
                        type: 'line',
                        label: "Nombe d'habitants en France",
                        data: this.population
                    }],
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });

            const naissancesChart = new Chart(this.$refs.naissances, {
                data: {
                    labels: this.annee,
                    datasets: [{
                        type: 'bar',
                        label: "Naissances",
                        data: this.naissances,
                        borderWidth: 1
                    }, {
                        type: 'line',
                        label: 'Différence de population',
                        data: this.differencePopulation
                    }]
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });

            this.charts.push(populationChart, naissancesChart);
        }
    }

}

createApp(app).mount('#app')