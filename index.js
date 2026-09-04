// =============================
// MOBILE MENU
// =============================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {

        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");

    } else {

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

    }

});


// Close menu after clicking link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

    });

});



// =============================
// HEADER ON SCROLL
// =============================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});



// =============================
// REVEAL ANIMATION
// =============================

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }

);

reveals.forEach(element => {

    revealObserver.observe(element);

});



// =============================
// ACTIVE NAVIGATION
// =============================

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});



// =============================
// TERMINAL TYPING EFFECT
// =============================

const typingElement = document.getElementById("typing");

const commands = [

    "learning python",
    "studying cybersecurity",
    "building projects",
    "learning linux",
    "securing the future"

];

let commandIndex = 0;
let letterIndex = 0;
let deleting = false;


function typeCommand() {

    const currentCommand = commands[commandIndex];

    if (!deleting) {

        typingElement.textContent =
            currentCommand.substring(
                0,
                letterIndex + 1
            );

        letterIndex++;

        if (letterIndex === currentCommand.length) {

            deleting = true;

            setTimeout(
                typeCommand,
                1800
            );

            return;

        }

    } else {

        typingElement.textContent =
            currentCommand.substring(
                0,
                letterIndex - 1
            );

        letterIndex--;

        if (letterIndex === 0) {

            deleting = false;

            commandIndex++;

            if (commandIndex === commands.length) {

                commandIndex = 0;

            }

        }

    }

    setTimeout(
        typeCommand,
        deleting ? 50 : 90
    );

}


typeCommand();



// =============================
// COUNTER ANIMATION
// =============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target =
                    Number(
                        counter.getAttribute(
                            "data-target"
                        )
                    );

                let current = 0;

                const increment =
                    Math.max(
                        1,
                        Math.floor(target / 50)
                    );

                const updateCounter = () => {

                    current += increment;

                    if (current >= target) {

                        counter.textContent =
                            target;

                    } else {

                        counter.textContent =
                            current;

                        requestAnimationFrame(
                            updateCounter
                        );

                    }

                };

                updateCounter();

                counterObserver.unobserve(
                    counter
                );

            }

        });

    },

    {
        threshold: 0.5
    }

);

counters.forEach(counter => {

    counterObserver.observe(counter);

});



// =============================
// CONTACT FORM
// =============================

const contactForm =
    document.getElementById(
        "contactForm"
    );

contactForm.addEventListener(
    "submit",
    event => {

        // event.preventDefault();

        const button =
            contactForm.querySelector(
                ".submit-btn"
            );

        const originalText =
            button.innerHTML;

        button.innerHTML =
            `
            Message Sent
            <i class="fa-solid fa-check"></i>
            `;

        setTimeout(() => {

            button.innerHTML =
                originalText;

            contactForm.reset();

        }, 2500);

    }
);



// =============================
// CURRENT YEAR
// =============================

document.getElementById(
    "year"
).textContent =
    new Date().getFullYear();



// =============================
// PARALLAX EFFECT
// =============================

window.addEventListener(
    "mousemove",
    event => {

        const x =
            (
                event.clientX /
                window.innerWidth
                -
                0.5
            );

        const y =
            (
                event.clientY /
                window.innerHeight
                -
                0.5
            );

        const heroCard =
            document.querySelector(
                ".hero-card"
            );

        if (
            heroCard &&
            window.innerWidth > 950
        ) {

            heroCard.style.transform =
                `
                rotate(2deg)
                translate(
                    ${x * 12}px,
                    ${y * 12}px
                )
                `;

        }

    }
);