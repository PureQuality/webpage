//

//--   ________  ___  ___  ________  _______           ________  ___  ___  ________  ___       ___  _________    ___    ___ 
//--  |\   __  \|\  \|\  \|\   __  \|\  ___ \         |\   __  \|\  \|\  \|\   __  \|\  \     |\  \|\___   ___\ |\  \  /  /|
//--  \ \  \|\  \ \  \\\  \ \  \|\  \ \   __/|        \ \  \|\  \ \  \\\  \ \  \|\  \ \  \    \ \  \|___ \  \_| \ \  \/  / /
//--   \ \   ____\ \  \\\  \ \   _  _\ \  \_|/__       \ \  \\\  \ \  \\\  \ \   __  \ \  \    \ \  \   \ \  \   \ \    / / 
//--    \ \  \___|\ \  \\\  \ \  \\  \\ \  \_|\ \       \ \  \\\  \ \  \\\  \ \  \ \  \ \  \____\ \  \   \ \  \   \/   / /  
//--     \ \__\    \ \_______\ \__\\ _\\ \_______\       \ \_____  \ \_______\ \__\ \__\ \_______\ \__\   \ \__\__/   / /    
//--      \|__|     \|_______|\|__|\|__|\|_______|        \|___| \__\|_______|\|__|\|__|\|_______|\|__|    \|__|\____/ /     
//--                                                            \|__|                                           \|___|/      
//--  


console.log("Welcome to PureQuality.xyz");


// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.textContent = isOpen ? "✕" : "☰";

});

// CLOSE MENU WHEN A LINK IS CLICKED

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");

    });

});



// SCROLL ANIMATIONS

const sections = document.querySelectorAll(
    ".about, .skills, .work, .contact"
);

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(function(section) {
    observer.observe(section);
});




