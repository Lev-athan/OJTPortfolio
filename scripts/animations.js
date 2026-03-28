const supportsScrollTimeline = CSS.supports('animation-timeline: view()');

if (!supportsScrollTimeline) {
  const revealTargets = document.querySelectorAll('.appear-line-on-view');

  if (revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    revealTargets.forEach((target) => observer.observe(target));
  }
}

// Wrap existing code
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLetterHover);
} else {
  initLetterHover();
}

function initLetterHover() {
  const fadeElements = document.querySelectorAll('.tagline');
  console.log('Found', fadeElements.length, 'appear-fade elements');
  
  fadeElements.forEach((el) => {
    // Split text into characters and wrap in spans
    el.innerHTML = el.textContent
      .split('')
      .map(char => {
        if (char === ' ') {
          return `<span style="display: inline-block; letter-spacing: 2px;">&#160;</span>`;
        }
        return `<span style="display: inline-block; transition: transform 0.1s ease; cursor: pointer; letter-spacing: 2px;">${char}</span>`;
      })
      .join('');
    
    // Add hover listeners to each span
    el.querySelectorAll('span').forEach((span) => {
      if (span.textContent.trim()) { // Only add listeners to non-space spans
        span.addEventListener('mouseenter', function() {
          this.style.transform = 'scale(2)';
        });
        span.addEventListener('mouseleave', function() {
          this.style.transform = 'scale(1)';
        });
      }
    });
  });
}