import { CONFIG } from '../config/constants.js';

export function initFooter() {
    const copy = document.getElementById('footer-copy');
    if (!copy) return;

    copy.textContent = `© ${CONFIG.YEAR} ${CONFIG.STORE_NAME}. Todos os direitos reservados.`;
}