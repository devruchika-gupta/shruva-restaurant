// ====================================
// GSAP Setup
// ====================================

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ====================================
// Page Loader
// ====================================

const loader = document.querySelector(".page-loader");
const loaderLine = document.querySelector(".loader-line");

window.addEventListener("DOMContentLoaded", () => {
    // Animate loader line
    requestAnimationFrame(() => {
        loaderLine.classList.add("active");
    });

    setTimeout(() => {
        loader.classList.add("hidden");
        document.body.style.cursor = "none";
        startHeroAnimation();
    }, 2000);
});

// ====================================
// Particle Canvas
// ====================================

const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3 - 0.1;
        this.opacity = Math.random() * 0.6 + 0.1;
        this.life = 0;
        this.maxLife = Math.random() * 200 + 100;
        this.color = Math.random() > 0.5 ? "212,175,55" : "255,255,255";
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life++;

        const progress = this.life / this.maxLife;
        this.currentOpacity = this.opacity * Math.sin(progress * Math.PI);

        if (this.life >= this.maxLife) {
            this.reset();
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.currentOpacity})`;
        ctx.fill();
    }
}

// Create particles
for (let i = 0; i < 120; i++) {
    const p = new Particle();
    p.life = Math.floor(Math.random() * p.maxLife);
    particles.push(p);
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

animateParticles();

// ====================================
// Cursor Glow
// ====================================

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    gsap.to(cursorGlow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power2.out"
    });
});

document.addEventListener("mouseenter", () => {
    cursorGlow.style.opacity = "1";
});

document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
});

// Scale cursor on interactive elements
const hoverTargets = document.querySelectorAll("a, button, .dish-card, .menu-item, .gallery-item");
hoverTargets.forEach(el => {
    el.addEventListener("mouseenter", () => {
        gsap.to(cursorGlow, { width: 400, height: 400, duration: .3 });
    });
    el.addEventListener("mouseleave", () => {
        gsap.to(cursorGlow, { width: 300, height: 300, duration: .3 });
    });
});

// ====================================
// Navbar Scroll Effect
// ====================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ====================================
// Mobile Menu
// ====================================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ====================================
// Active Navigation
// ====================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 160) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// ====================================
// Hero Animation (starts after loader)
// ====================================

function startHeroAnimation() {
    const heroTimeline = gsap.timeline();

    heroTimeline
        .from(".navbar", {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        })
        .from(".hero-tagline", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.4")
        .from(".hero h1", {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.3")
        .from(".hero p", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.5")
        .from(".hero-buttons", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.4")
        .from(".hero-scroll-indicator", {
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.2")
        .from(".hero-bg-text", {
            opacity: 0,
            scale: 1.2,
            duration: 2,
            ease: "power3.out"
        }, "-=1.5");
}

// ====================================
// Hero Parallax
// ====================================

gsap.to(".hero-content", {
    y: 130,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

gsap.to(".hero-bg-text", {
    y: 180,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// ====================================
// Section Reveal Animation
// ====================================

gsap.utils.toArray("section").forEach(section => {
    gsap.fromTo(section,
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: section,
                start: "top 95%",
                once: true
            }
        }
    );
});

// ====================================
// Section Headers Animation
// ====================================

gsap.utils.toArray(".section-header").forEach(header => {
    gsap.fromTo(header,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: header,
                start: "top 95%",
                once: true
            }
        }
    );
});

// ====================================
// Cards Stagger Animation
// ====================================

const cardSelectors = [
    ".stat-card",
    ".dish-card",
    ".timeline-item",
    ".chef-card",
    ".gallery-item",
    ".testimonial-card",
    ".contact-card"
];

cardSelectors.forEach(selector => {
    const cards = document.querySelectorAll(selector);
    const parents = new Set();
    cards.forEach(c => parents.add(c.parentElement));

    parents.forEach(parent => {
        const children = parent.querySelectorAll(selector);
        gsap.fromTo(children,
            { opacity: 0, y: 60 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: parent,
                    start: "top 95%",
                    once: true
                }
            }
        );
    });
});

// ====================================
// Stats Counter Animation
// ====================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    ScrollTrigger.create({
        trigger: counter,
        start: "top 85%",
        onEnter: () => {
            let target = +counter.dataset.target;
            let obj = { value: 0 };

            gsap.to(obj, {
                value: target,
                duration: 2.2,
                ease: "power2.out",
                onUpdate: () => {
                    let current = Math.floor(obj.value);
                    if (target === 15000) {
                        counter.innerText = current.toLocaleString() + "+";
                    } else if (target === 49) {
                        counter.innerText = (current / 10).toFixed(1) + "★";
                    } else {
                        counter.innerText = current + "+";
                    }
                }
            });
        }
    });
});

// ====================================
// Dish Cards — 3D Tilt Effect
// ====================================

const dishCards = document.querySelectorAll(".dish-card");

dishCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 10;
        const rotateX = ((y / rect.height) - 0.5) * -10;

        gsap.to(card, {
            rotateX,
            rotateY,
            scale: 1.03,
            duration: 0.3,
            ease: "power2.out",
            transformPerspective: 1000
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
            transformPerspective: 1000
        });
    });
});

// ====================================
// Menu Filter with Image Animation
// ====================================

const menuBtns = document.querySelectorAll(".menu-btn");
const menuItems = document.querySelectorAll(".menu-item");

function filterMenu(category) {
    // Hide all
    menuItems.forEach(item => {
        item.style.display = "none";
        item.style.opacity = "0";
    });

    // Show selected
    const activeItems = document.querySelectorAll(`.menu-item.${category}`);

    activeItems.forEach(item => {
        item.style.display = "flex";
        item.style.opacity = "0";
    });

    // Small delay so display:flex takes effect before GSAP reads layout
    requestAnimationFrame(() => {
        gsap.fromTo(
            activeItems,
            { opacity: 0, y: 30, scale: 0.97 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out"
            }
        );
    });
}

menuBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".menu-btn.active")?.classList.remove("active");
        btn.classList.add("active");
        filterMenu(btn.dataset.category);
    });
});

// Default active on load
window.addEventListener("DOMContentLoaded", () => {
    const activeBtn = document.querySelector(".menu-btn.active");
    if (activeBtn) filterMenu(activeBtn.dataset.category);
});

// ====================================
// Menu Items Hover Shine Effect
// ====================================

document.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("mousemove", (e) => {
        const rect = item.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        item.style.setProperty("--shine-x", `${x}%`);
        item.style.setProperty("--shine-y", `${y}%`);
    });
});

// ====================================
// Gallery Lightbox (Simple)
// ====================================

const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        const img = item.querySelector("img");
        if (!img) return;

        const overlay = document.createElement("div");
        overlay.style.cssText = `
            position:fixed; inset:0; background:rgba(0,0,0,.92);
            z-index:9999; display:flex; align-items:center;
            justify-content:center; cursor:zoom-out; padding:20px;
        `;

        const imgEl = document.createElement("img");
        imgEl.src = img.src;
        imgEl.style.cssText = `
            max-width:90vw; max-height:90vh; border-radius:16px;
            box-shadow:0 0 80px rgba(212,175,55,.3);
            object-fit:contain;
        `;

        overlay.appendChild(imgEl);
        document.body.appendChild(overlay);

        gsap.from(imgEl, { scale: 0.85, opacity: 0, duration: 0.4, ease: "power3.out" });

        overlay.addEventListener("click", () => {
            gsap.to(imgEl, {
                scale: 0.85, opacity: 0, duration: 0.3, ease: "power3.in",
                onComplete: () => overlay.remove()
            });
        });
    });
});

// ====================================
// Reservation Form Feedback
// ====================================

const reservationForm = document.querySelector(".reservation-form");

if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = reservationForm.querySelector("button[type='submit']");
        const originalText = btn.textContent;

        btn.textContent = "✓ Reservation Received!";
        btn.style.background = "linear-gradient(135deg, #4CAF50, #66BB6A)";
        btn.style.color = "#fff";
        btn.disabled = true;

        gsap.from(btn, { scale: 0.95, duration: 0.3, ease: "back.out(2)" });

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = "";
            btn.style.color = "";
            btn.disabled = false;
            reservationForm.reset();
        }, 3500);
    });
}

// ====================================
// About Image Parallax
// ====================================

gsap.to(".about-image img", {
    y: -30,
    ease: "none",
    scrollTrigger: {
        trigger: ".about",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});

// ====================================
// Testimonial Cards — Stagger on Scroll
// ====================================

gsap.fromTo(".testimonial-card",
    { opacity: 0, y: 50 },
    {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".testimonial-grid",
            start: "top 95%",
            once: true
        }
    }
);

// ====================================
// Contact Cards Stagger
// ====================================

gsap.fromTo(".contact-card",
    { opacity: 0, y: 40 },
    {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".contact-grid",
            start: "top 95%",
            once: true
        }
    }
);

// ====================================
// Footer Reveal
// ====================================

gsap.fromTo(".footer-col",
    { opacity: 0, y: 40 },
    {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".footer",
            start: "top 95%",
            once: true
        }
    }
);

// ====================================
// Smooth Anchor Scrolling
// ====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
        const target = document.querySelector(anchor.getAttribute("href"));
        if (target) {
            e.preventDefault();
            gsap.to(window, {
                scrollTo: { y: target, offsetY: 80 },
                duration: 1.2,
                ease: "power3.inOut"
            });
        }
    });
});