// ===== IMPORTS =====
import { initWhatsapp } from './core/whatsapp.js';
import { initFooter } from './core/footer.js';
import { initCarousel } from './core/carousel-test.js';   // ← NOVO

// ===== ANIMAÇÕES DE SCROLL =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ===== HEADER QUE ESCONDE AO ROLAR =====
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        if (current > lastScroll && current > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScroll = current;
    });
}

// ===== BOOTSTRAP (inicialização geral) =====
function init() {
    initWhatsapp();
    initFooter();
    initCarousel();       // ← NOVO
    initScrollAnimations();
    initHeaderScroll();
}

// Aguarda o DOM estar pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}