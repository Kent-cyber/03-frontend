import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const myApp = {
    data() {
        return {
            number: 0,
            size: 16,
            firstname: '',
            lastname: '',
            cities: ['Annecy', 'Grenoble', 'Lyon', 'Chambéry', 'Bourg-en-Bresse']
        }
    },

    methods: {

        increaseSize() {
            if (this.size >= 48) {
                this.size = 16;
            } else {
                this.size++;
            }
        },

        decreaseSize() {
            if (this.size <= 8) {
                this.size = 16;
            } else {
                this.size--;
            }
        },
    }
}

createApp(myApp).mount('#app');