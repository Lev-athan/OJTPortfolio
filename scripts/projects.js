// const slider = document.getElementById('projectSlider');
// const cards = slider.querySelectorAll('.card');
// const halfDiv = document.querySelector('.half-rotating');
// let currentIndex = 0;
// let isInProjects = false;

// // Helper to get projects section position
// function isProjectsInView() {
//   const section = document.getElementById('projects');
//   const rect = section.getBoundingClientRect();
//   return rect.top < window.innerHeight && rect.bottom > 0;
// }

// // Rotate the half div as you scroll
// window.addEventListener('scroll', () => {
//   if (!halfDiv) return;
//   const section = document.getElementById('projects');
//   const rect = section.getBoundingClientRect();
//   const scrollPercent = Math.min(Math.max((window.innerHeight - rect.top) / (rect.height + window.innerHeight), 0), 1);
//   halfDiv.style.transform = `rotate(${scrollPercent * 360}deg)`;
// });

// // Slider scroll navigation
// window.addEventListener('wheel', (e) => {
//   if (!isProjectsInView()) return;

//   // Scrolling down
//   if (e.deltaY > 0 && currentIndex < cards.length - 1) {
//     e.preventDefault();
//     currentIndex++;
//     slider.scrollTo({ left: currentIndex * cards[0].offsetWidth, behavior: 'smooth' });
//   }
//   // Scrolling up
//   else if (e.deltaY < 0 && currentIndex > 0) {
//     e.preventDefault();
//     currentIndex--;
//     slider.scrollTo({ left: currentIndex * cards[0].offsetWidth, behavior: 'smooth' });
//   }
//   // At last card, allow scroll down to next section
//   else if (e.deltaY > 0 && currentIndex === cards.length - 1) {
//     // Do not preventDefault, allow normal scroll
//   }
//   // At first card, allow scroll up to previous section
//   else if (e.deltaY < 0 && currentIndex === 0) {
//     // Do not preventDefault, allow normal scroll
//   }
// }, { passive: false });