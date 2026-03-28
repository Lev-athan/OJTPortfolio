
// window.addEventListener('scroll', () => {
//     // 1. Define your sections and their target colors
//     const sections = [
//         { id: 'home', color: { r: 232, g: 232, b: 232 } },      // Light
//         { id: 'about', color: { r: 0, g: 0, b: 0 } },           // Dark
//         { id: 'projects', color: { r: 232, g: 232, b: 232 } },   // Light
//         { id: 'reel-film', color: { r: 0, g: 0, b: 0 } },    // Dark (Reel Container)
//         { id: 'ojt-details', color: { r: 232, g: 232, b: 232 } }, // Light (OJT Details)
//         { id: 'camera', color: { r: 0, g: 0, b: 0 } },          // Dark (Camera Container)
//         { id: 'task-details', color: { r: 232, g: 232, b: 232 } }, // Light (Task Details)
//         { id: 'contact', color: { r: 0, g: 0, b: 0 } }          // Dark (Footer)
//     ];

//     const scrollY = window.scrollY + window.innerHeight / 8; // Middle of screen trigger

//     console.log("ScrollY: ", window.scrollY, "innerHeight: ",window.innerHeight);
//     let r, g, b;

//     // 2. Find which two sections we are currently between
//     for (let i = 0; i < sections.length - 1; i++) {

//         const current = document.getElementById(sections[i].id);
//         const next = document.getElementById(sections[i+1].id);

//         console.log(`Checking between ${sections[i].id} and ${sections[i+1].id}`);

//         if (!current || !next) continue;

//         const startPos = current.offsetTop;
//         const endPos = next.offsetTop;

//         if (scrollY >= startPos && scrollY <= endPos) {
//           console.log("fading..");
//             // Calculate progress (0 to 1) between these two specific sections
//             const progress = (scrollY - startPos) / (endPos - startPos);
            
//             const startCol = sections[i].color;
//             const endCol = sections[i+1].color;

//             // Interpolate colors
//             r = Math.round(startCol.r + (endCol.r - startCol.r) * progress);
//             g = Math.round(startCol.g + (endCol.g - startCol.g) * progress);
//             b = Math.round(startCol.b + (endCol.b - startCol.b) * progress);
            
//             break; 
//         }
//     }

//     // 3. Fallbacks for start and end of page
//     if (!r && scrollY < document.getElementById(sections[0].id).offsetTop) {
//         ({r, g, b} = sections[0].color);
//     } else if (!r) {
//         ({r, g, b} = sections[sections.length - 1].color);
//     }

//     document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
// });