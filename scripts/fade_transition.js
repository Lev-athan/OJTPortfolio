// Transition body background as you scroll through sections
window.addEventListener('scroll', () => {
  const homeSection = document.getElementById('home');
  const aboutSection = document.getElementById('about');
  const projectsSection = document.getElementById('projects');

  if (!homeSection || !aboutSection || !projectsSection) return;

  const homeBottom = homeSection.offsetTop + homeSection.offsetHeight;
  const aboutTop = aboutSection.offsetTop;
  const aboutBottom = aboutTop + aboutSection.offsetHeight;
  const projectsTop = projectsSection.offsetTop;
  const projectsBottom = projectsTop + projectsSection.offsetHeight;
  const scrollY = window.scrollY + window.innerHeight / 1.25;

  const lightColor = { r: 232, g: 232, b: 232 }; // #E8E8E8
  const darkColor = { r: 0, g: 0, b: 0 };         // #000000

  let r, g, b;

  // Phase 1: Home -> About (light to black) - starts earlier, ends later
  if (scrollY <= aboutTop + (aboutBottom - aboutTop) * 0.5) {
    let progress = 0;
    // Start fading earlier (from middle of home section)
    const fadeStart = homeBottom - (homeSection.offsetHeight * 0.25);
    // End fading later (halfway into about section)
    const fadeEnd = aboutTop + (aboutBottom - aboutTop) * 0.5;
    
    if (scrollY > fadeStart) {
      progress = Math.min((scrollY - fadeStart) / (fadeEnd - fadeStart), 1);
      console.log("Phase 1 - Progress:", progress);
    }
    r = Math.round(lightColor.r + (darkColor.r - lightColor.r) * progress);
    g = Math.round(lightColor.g + (darkColor.g - lightColor.g) * progress);
    b = Math.round(lightColor.b + (darkColor.b - lightColor.b) * progress);
  }
  // Phase 2: Inside About section (stay black)
  else if (scrollY > aboutTop + (aboutBottom - aboutTop) * 0.5 && scrollY <= aboutBottom - (aboutBottom - aboutTop) * 0.25) {
    r = darkColor.r;
    g = darkColor.g;
    b = darkColor.b;
  }
  // Phase 3: About -> Projects (black to light) - starts earlier, ends later
  else if (scrollY > aboutBottom - (aboutBottom - aboutTop) * 0.25 && scrollY <= projectsTop + (projectsBottom - projectsTop) * 0.5) {
    // Start fading earlier (from 75% of about section)
    const fadeStart = aboutBottom - (aboutBottom - aboutTop) *.75;
    // End fading later (halfway into projects section)
    const fadeEnd = projectsTop + (projectsBottom - projectsTop) * 0.75;
    
    let progress = Math.min((scrollY - fadeStart) / (fadeEnd - fadeStart), 1);
    r = Math.round(darkColor.r + (lightColor.r - darkColor.r) * progress);
    g = Math.round(darkColor.g + (lightColor.g - darkColor.g) * progress);
    b = Math.round(darkColor.b + (lightColor.b - darkColor.b) * progress);

    console.log("Phase 3 - Progress:", progress);
  }
  // Phase 4: Projects and beyond (stay light)
  else {
    r = lightColor.r;
    g = lightColor.g;
    b = lightColor.b;
  }

  console.log("ScrollY:", scrollY);

  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});