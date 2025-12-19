// Camera section - show "SMILE!" text and flash effect
const cameraContainer = document.querySelector('.camera-container');
const cameraTextLines = document.querySelectorAll('.camera-text h1');
const cameraFlash = document.querySelector('.camera-flash');
const cameraWrap = document.querySelector('.camera-wrap');

let hasFlashed = false; // Prevent multiple flashes

if (cameraContainer && cameraTextLines.length > 0) {
    window.addEventListener('scroll', () => {
        const rect = cameraContainer.getBoundingClientRect();
        const containerHeight = cameraContainer.offsetHeight;
        const viewportHeight = window.innerHeight;

        // Only animate when container is in view
        if (rect.top > viewportHeight || rect.bottom < 0) {
            hasFlashed = false; // Reset when out of view
            // Reset camera wrap visibility when out of view
            if (cameraWrap) {
                cameraWrap.classList.remove('hidden');
            }
            cameraContainer.classList.remove('flashed');
            return;
        }

        // Calculate scroll progress through the container (0 to 1)
        const scrollProgress = Math.max(0, (viewportHeight - rect.top) / (viewportHeight + containerHeight));

        // Show "SMILE!" at 20% scroll
        if (scrollProgress >= 0.2) {
            cameraTextLines[0].classList.add('visible');
        } else {
            cameraTextLines[0].classList.remove('visible');
        }

        // Trigger flash at 60% scroll
        if (scrollProgress >= 0.6) {
            // Trigger flash only once
            if (!hasFlashed && cameraFlash) {
                cameraFlash.classList.add('flash');
                hasFlashed = true;

                // After flash, hide camera and transition background
                setTimeout(() => {
                    // Hide camera image and text
                    if (cameraWrap) {
                        cameraWrap.classList.add('hidden');
                    }
                    // Change container background
                    cameraContainer.classList.add('flashed');
                }, 300); // Start hiding after flash peaks

                // Remove flash class after animation completes
                setTimeout(() => {
                    cameraFlash.classList.remove('flash');
                }, 1000);
            }
        }
    });
}