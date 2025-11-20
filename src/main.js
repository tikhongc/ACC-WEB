import { createApp } from 'vue';
import App from './App.vue';

// Import Arco Design UI library
import ArcoVue from '@arco-design/web-vue';
import ArcoVueIcon from '@arco-design/web-vue/es/icon';

// Import Arco Design styles first so local styles can override
import '@arco-design/web-vue/dist/arco.css';

// Import all CSS files in the correct order
// Step 1: CSS Variables
import './assets/styles/variables.css';

// Step 2: Layout styles
import './assets/styles/layout.css';

// Step 3: Main/base styles
import './assets/styles/main.css';

// Import SVG sprite for file type icons
import './assets/icons/svg-sprite.svg';

import enUS from '@arco-design/web-vue/es/locale/lang/en-us';

const app = createApp(App);

// Use Arco Design
app.use(ArcoVue, { locale: enUS });
app.use(ArcoVueIcon);

app.mount('#app');
