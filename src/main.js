// Import components and utilities
import { initTheme } from './utils/theme.js';
import { initRouter } from './utils/router.js';
import { initModal } from './components/modal.js';
import { initCards } from './components/cards.js';
import { initContactForm } from './components/contact.js';

// Initialize the application
const initApp = () => {
    // Initialize theme
    initTheme();
    
    // Initialize router
    initRouter();
    
    // Initialize modal
    initModal();
    
    // Initialize cards
    initCards();
    
    // Initialize contact form
    initContactForm();
};

// Start the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', initApp); 