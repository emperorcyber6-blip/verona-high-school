/* ===================================================================
   VERONA HIGH SCHOOL — LIGHTBOX.JS
   Vanilla JS lightbox with keyboard nav and touch swipe
   =================================================================== */
(function () {
    'use strict';

    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const lbImg = document.getElementById('lbImg');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');
    const lbCaption = document.getElementById('lbCaption');

    let images = [];
    let current = 0;
    let touchStartX = 0;

    function buildImageList() {
        images = Array.from(document.querySelectorAll('.gallery-item[data-lightbox]'))
            .map(item => ({
                src: item.dataset.lightbox,
                caption: item.dataset.caption || ''
            }));
    }

    function open(index) {
        current = index;
        show(current);
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function show(index) {
        if (!images.length) return;
        current = (index + images.length) % images.length;
        lbImg.style.opacity = '0';
        lbImg.style.transform = 'scale(.92)';
        setTimeout(() => {
            lbImg.src = images[current].src;
            if (lbCaption) lbCaption.textContent = images[current].caption;
            lbImg.onload = () => {
                lbImg.style.opacity = '1';
                lbImg.style.transform = 'scale(1)';
            };
        }, 180);
    }

    // Wire gallery items
    document.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item[data-lightbox]');
        if (!item) return;
        buildImageList();
        const idx = images.findIndex(i => i.src === item.dataset.lightbox);
        open(idx >= 0 ? idx : 0);
    });

    if (lbClose) lbClose.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    if (lbPrev) lbPrev.addEventListener('click', () => show(current - 1));
    if (lbNext) lbNext.addEventListener('click', () => show(current + 1));

    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') show(current - 1);
        if (e.key === 'ArrowRight') show(current + 1);
    });

    // Touch swipe
    lightbox.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) show(diff > 0 ? current + 1 : current - 1);
    });

})();
