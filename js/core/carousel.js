// ===== Carrossel de Produtos =====
export function initCarousel() {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;

    const track = carousel.querySelector('#carousel-track');
    const prevBtn = carousel.querySelector('.carousel-btn-prev');
    const nextBtn = carousel.querySelector('.carousel-btn-next');
    const dotsContainer = carousel.querySelector('#carousel-dots');
    const cards = Array.from(track.children);

    let currentIndex = 0;
    let cardsPerView = getCardsPerView();

    // Quantos cards cabem por vez (responsivo)
    function getCardsPerView() {
        return window.innerWidth <= 768 ? 1 : 2;
    }

    // Total de "páginas" (posições possíveis)
    function getMaxIndex() {
        return Math.max(0, cards.length - cardsPerView);
    }

    // Calcula largura de um card + gap
    function getStepSize() {
        const card = cards[0];
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return card.getBoundingClientRect().width + gap;
    }

    // Move o carrossel para o índice atual
    function updatePosition() {
        const step = getStepSize();
        track.style.transform = `translateX(-${currentIndex * step}px)`;

        prevBtn.disabled = currentIndex <= 0;
        nextBtn.disabled = currentIndex >= getMaxIndex();

        updateDots();
    }

    // Gera os dots dinamicamente
    function buildDots() {
        dotsContainer.innerHTML = '';
        const total = getMaxIndex() + 1;
        for (let i = 0; i < total; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Ir para o produto ${i + 1}`);
            dot.addEventListener('click', () => {
                currentIndex = i;
                updatePosition();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }

    // Navegação
    function goPrev() {
        if (currentIndex > 0) {
            currentIndex--;
            updatePosition();
        }
    }

    function goNext() {
        if (currentIndex < getMaxIndex()) {
            currentIndex++;
            updatePosition();
        }
    }

    // Eventos
    prevBtn.addEventListener('click', goPrev);
    nextBtn.addEventListener('click', goNext);

    // Teclado
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === 'ArrowRight') goNext();
    });

    // Recalcula ao redimensionar
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const newPerView = getCardsPerView();
            if (newPerView !== cardsPerView) {
                cardsPerView = newPerView;
                currentIndex = 0;
                buildDots();
            }
            updatePosition();
        }, 200);
    });

    // Inicializa
    buildDots();
    updatePosition();
}