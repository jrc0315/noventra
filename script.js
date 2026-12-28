const year = document.querySelector("#year");
year.textContent = new Date( ).getFullYear( );
const button = document.querySelector("#details-btn");
const details = document.querySelector("#project-details");

button.addEventListener("click", ( ) => {
    details.hidden = !details.hidden;
    button.textContent = details.hidden ? "Show details" : "Hide details";
    button.setAttribute("aria-expanded", String(!details.hidden));
});
const menuButton = document.querySelector("#menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", ( ) => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});
function closeMenu() {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
} 
const links = navLinks.querySelectorAll("a");

links.forEach((link) => {
    link.addEventListener("click", () => {
       closeMenu();
    });
});
const themeButton = document.querySelector("#theme-btn");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "violet") {
    document.body.classList.add("violet-theme");
    themeButton.setAttribute("aria-pressed", "true");
}

themeButton.addEventListener("click", () => {
    const violetOn = document.body.classList.toggle("violet-theme");
    themeButton.setAttribute("aria-pressed", String(violetOn));

    localStorage.setItem("theme", violetOn ? "violet" : "default");
});
const mobileScreen = window.matchMedia("(max-width: 600px)");

mobileScreen.addEventListener("change", () => {
    if (!mobileScreen.matches) {
        closeMenu();
    }
}); 
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileScreen.matches && navLinks.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
    }
});
document.addEventListener("click", (event) => {
    if (mobileScreen.matches &&
        navLinks.classList.contains("is-open") &&
        !event.target.closest("nav")) {
        closeMenu();
    }
});
const sections = document.querySelectorAll("section[id]");

function highlightCurrentLink() {
    let currentSection = "#";
    const marker = window.innerHeight * 0.35;

    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
            currentSection = section.id === "home" ? "#" : "#" + section.id;
        }
    });

    links.forEach((link) => {
        if (link.getAttribute("href") === currentSection) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

highlightCurrentLink();
window.addEventListener("scroll", highlightCurrentLink);
window.addEventListener("resize", highlightCurrentLink);