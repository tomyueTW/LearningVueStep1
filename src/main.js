import { createApp } from 'vue';
import { Quasar } from 'quasar';

// Quasar CSS
import 'quasar/src/css/index.sass';

// Quasar icon set
import '@quasar/extras/material-icons/material-icons.css';

// Tailwind（utility class，tw- 前綴）
import './css/tailwind.css';

import App from './App.vue';

const app = createApp(App);
app.use(Quasar, { plugins: {} });
app.mount('#app');
