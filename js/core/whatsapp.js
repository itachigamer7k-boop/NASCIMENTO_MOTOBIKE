import { CONFIG } from '../config/constants.js';

export function initWhatsapp() {
    const links = document.querySelectorAll('[data-whatsapp]');
    if (!links.length) return;

    const url = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(CONFIG.WHATSAPP_MESSAGE)}`;

    links.forEach(link => {
        link.setAttribute('href', url);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });
}