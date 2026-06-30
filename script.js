function zurSpeisekarte() {
    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.padding = "10px 40px";
        header.style.background = "rgba(91, 58, 41, 0.98)";
    } else {
        header.style.padding = "18px 40px";
        header.style.background = "rgba(91, 58, 41, 0.95)";
    }
});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});