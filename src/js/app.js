import Alpine from 'alpinejs';
import './api.js';
import './auth.js';
import './store.js';
import { initRouter } from './router.js';

import './components/navbar.js';
import './components/loginForm.js';
import './components/productCard.js';
import './components/publicationCard.js';
import './components/commentSection.js';
import './components/pubCard.js';
import './components/cartItem.js';
import './components/checkoutForm.js';
import './components/orderList.js';
import './components/favoriteList.js';
import './components/addressForm.js';
import './components/sellerProductForm.js';
import './components/sellerBusinessForm.js';
import './components/publicationForm.js';
import './components/userProfile.js';

window.Alpine = Alpine;

Alpine.start();

document.addEventListener('alpine:initialized', () => {
    initRouter();
});
