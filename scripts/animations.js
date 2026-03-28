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
