
// Rotate .reel as you scroll
window.addEventListener('scroll', () => {
  const reel = document.querySelector('.reel');
  const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  reel.style.transform = `rotate(${scrollPercent * 360}deg)`;
});
