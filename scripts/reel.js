// Spin reel-image as you scroll through reel-container
const reelContainer = document.querySelector('.reel-container');
const reelImage = document.querySelector('.reel-image img');
const reelTextLines = document.querySelectorAll('.reel-text h1');

if (reelContainer && reelImage) {
    window.addEventListener('scroll', () => {
        const rect = reelContainer.getBoundingClientRect();
        const containerHeight = reelContainer.offsetHeight;
        const viewportHeight = window.innerHeight;

        // Only animate when container is in view
        if (rect.top > viewportHeight || rect.bottom < 0) return;

        // Calculate scroll progress through the container (0 to 1)
        const scrollProgress = Math.max(0, (viewportHeight - rect.top) / (viewportHeight + containerHeight));

        // Rotate based on scroll progress (full rotations)
        const rotation = scrollProgress * 220; // 2 full rotations (720 degrees)
        reelImage.style.transform = `rotate(${rotation}deg)`;

        // Fade in text based on scroll progress (delayed)
        if (reelTextLines.length >= 2) {
            // "Ready to go" - fades in later (starts at 20% scroll)
            const line1Progress = Math.min((scrollProgress - 0.20) / 0.15, 1);
            if (line1Progress >= 0.5) {
                reelTextLines[0].classList.add('visible');
            } else {
                reelTextLines[0].classList.remove('visible');
            }

            // "Back in time" - fades in after (starts at 28% scroll)
            const line2Progress = Math.min((scrollProgress - 0.28) / 0.15, 1);
            if (line2Progress >= 0.5) {
                reelTextLines[1].classList.add('visible');
            } else {
                reelTextLines[1].classList.remove('visible');
            }
        }
    });
}