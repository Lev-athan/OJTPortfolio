window.addEventListener('scroll', () => {
    const parallaxContainer = document.querySelector('.parallax-container');
    if (!parallaxContainer) return;

    const rect = parallaxContainer.getBoundingClientRect();
    const scrollProgress = -rect.top;

    const bgReel1 = document.querySelector('.background_reel_1');
    const bgReel2 = document.querySelector('.background_reel_2');

    if (bgReel1) {

        let translateY1 = scrollProgress * 0.2;
        // Clamp vertical translation too (optional)
        translateY1 = Math.min(translateY1, 300);
        translateY1 = Math.max(translateY1, -100);

        bgReel1.style.transform = `translateY(${translateY1}px)`;

        const maxScrollLeft1 = bgReel1.scrollWidth - bgReel1.clientWidth;
        let scrollAmount1 = maxScrollLeft1 - (scrollProgress * 0.1); // Slower scroll for bgReel1
        scrollAmount1 = Math.max(0, Math.min(scrollAmount1, maxScrollLeft1));
        bgReel1.scrollLeft = scrollAmount1;
    }

    if (bgReel2) {

        let translateY2 = scrollProgress * 0.2;
        // Clamp vertical translation too (optional)
        translateY2 = Math.min(translateY2, 300);
        translateY2 = Math.max(translateY2, -100);

        bgReel2.style.transform = `translateY(${translateY2}px)`;

        const maxBgScrollLeft2 = bgReel2.scrollWidth - bgReel2.clientWidth;
        let scrollAmount2 = scrollProgress * 0.1; // Slower scroll for bgReel2
        scrollAmount2 = Math.max(0, Math.min(scrollAmount2, maxBgScrollLeft2));
        bgReel2.scrollLeft = scrollAmount2;
    }

    const filmReel1 = document.querySelector('.film_reel_1');
    const filmReel2 = document.querySelector('.film_reel_2');

    // Film Reel 1 - scroll content left
    if (filmReel1) {
        const maxScrollLeft1 = filmReel1.scrollWidth - filmReel1.clientWidth;
        let scrollAmount1 = scrollProgress * 0.2;
        scrollAmount1 = Math.max(0, Math.min(scrollAmount1, maxScrollLeft1));
        filmReel1.scrollLeft = scrollAmount1;
    }

    // Film Reel 2 - scroll content right (start from end, scroll to start)
    if (filmReel2) {
        const maxScrollLeft2 = filmReel2.scrollWidth - filmReel2.clientWidth;
        let scrollAmount2 = maxScrollLeft2 - (scrollProgress * 0.2);
        scrollAmount2 = Math.max(0, Math.min(scrollAmount2, maxScrollLeft2));
        filmReel2.scrollLeft = scrollAmount2;
    }


});