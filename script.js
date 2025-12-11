// ---------------- MOBILE MENU ----------------
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// ---------------- UPDATE YEAR ----------------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------------- TYPING EFFECT ----------------
const roles = [
    "Java Full-Stack Developer",
    "Backend Developer",
    "Spring Boot Developer",
    "Angular Developer"
];

let i = 0, j = 0;
let current = "";
let isDeleting = false;
const typingElement = document.querySelector(".typing");

function type() {
    current = roles[i];

    if (!isDeleting) {
        typingElement.textContent = current.slice(0, j++);
        if (j > current.length) {
            isDeleting = true;
            setTimeout(type, 1000);
            return;
        }
    } else {
        typingElement.textContent = current.slice(0, j--);
        if (j < 0) {
            isDeleting = false;
            i = (i + 1) % roles.length;
        }
    }

    setTimeout(type, isDeleting ? 60 : 100);
}

type();
