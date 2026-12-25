/* =========================================
   SONIYA AGRAWAL — MAIN INTERACTIONS
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    // 1. SCROLL PROGRESS & HEADER ELEVATION & ACTIVE NAV
    const progressBar = document.getElementById("scrollProgress");
    const header = document.getElementById("siteHeader");
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function onScroll() {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (header) header.classList.toggle("scrolled", window.scrollY > 30);

        const scrollPos = window.scrollY + 180;
        let currentId = "home";
        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop) {
                currentId = sec.getAttribute("id");
            }
        });
        navLinks.forEach(link => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${currentId}`);
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 2. CUSTOM CURSOR (desktop fine pointers only)
    const cursorDot = document.getElementById("cursorDot");
    const cursorRing = document.getElementById("cursorRing");

    if (isFinePointer && cursorDot && cursorRing && !prefersReducedMotion) {
        let mouseX = -100, mouseY = -100;
        let ringX = -100, ringY = -100;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        function renderCursor() {
            ringX += (mouseX - ringX) * 0.16;
            ringY += (mouseY - ringY) * 0.16;
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
            requestAnimationFrame(renderCursor);
        }
        renderCursor();

        const interactiveSel = "a, button, input, textarea, .skill-card, .project-showcase, .cert-card, .community-card";
        document.querySelectorAll(interactiveSel).forEach(el => {
            el.addEventListener("mouseenter", () => cursorRing.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => cursorRing.classList.remove("cursor-hover"));
        });
    }

    // 3. MOBILE NAVIGATION (preserves animated <span> bars!)
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("active");
            menuToggle.classList.toggle("is-open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("active");
                menuToggle.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", (e) => {
            if (mainNav.classList.contains("active") &&
                !mainNav.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                mainNav.classList.remove("active");
                menuToggle.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // 4. INTERACTIVE BRIGHT PARTICLE CANVAS (listens on .hero so pointer-events never blocks it!)
    const canvas = document.getElementById("particleCanvas");
    const heroSection = document.getElementById("home");

    if (canvas && heroSection && !prefersReducedMotion) {
        const ctx = canvas.getContext("2d");
        const palette = [
            "rgba(255, 107, 74, 0.55)",
            "rgba(13, 148, 136, 0.50)",
            "rgba(255, 183, 3, 0.55)",
            "rgba(124, 58, 237, 0.45)",
            "rgba(236, 72, 153, 0.45)"
        ];
        let particles = [];
        let width = 0, height = 0;
        const mouse = { x: null, y: null, radius: 130 };

        function resizeCanvas() {
            const rect = heroSection.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(Math.floor((width * height) / 18000), 65);
            particles = Array.from({ length: count }, (_, i) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                r: Math.random() * 2.8 + 1.4,
                color: palette[i % palette.length]
            }));
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < mouse.radius && dist > 0.1) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        p.x -= (dx / dist) * force * 1.4;
                        p.y -= (dy / dist) * force * 1.4;
                    }
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < 110) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(255, 107, 74, ${0.14 * (1 - d / 110)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        heroSection.addEventListener("mousemove", (e) => {
            const rect = heroSection.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        heroSection.addEventListener("mouseleave", () => {
            mouse.x = null;
            mouse.y = null;
        });

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();
        animateParticles();
    }

    // 5. MAGNETIC BUTTONS (targets .magnetic properly!)
    if (isFinePointer && !prefersReducedMotion) {
        document.querySelectorAll(".magnetic").forEach(el => {
            el.addEventListener("mousemove", (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.14}px, ${y * 0.16}px)`;
            });
            el.addEventListener("mouseleave", () => {
                el.style.transform = "";
            });
        });
    }

    // 6. SUBTLE 3D TILT FOR PROJECT CARDS
    if (isFinePointer && !prefersReducedMotion) {
        document.querySelectorAll(".tilt-card").forEach(card => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${-py * 4}deg) translateY(-6px)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }

    // 7. TECH STACK INTERACTIVE CATEGORY FILTER
    const filterButtons = document.querySelectorAll(".filter-btn");
    const skillCards = document.querySelectorAll(".skill-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            skillCards.forEach(card => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !match);
                if (match && !prefersReducedMotion) {
                    card.classList.remove("card-pop");
                    void card.offsetWidth;
                    card.classList.add("card-pop");
                }
            });
        });
    });

    // 8. FULLSCREEN LIGHTBOX (Community Photos & Certificates)
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxBackdrop = document.getElementById("lightboxBackdrop");
    let lastTrigger = null;

    function openLightbox(trigger) {
        if (!lightbox || !lightboxImg) return;
        lastTrigger = trigger;
        lightboxImg.src = trigger.dataset.lightboxSrc;
        lightboxImg.alt = trigger.dataset.lightboxTitle || "Preview image";
        if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.lightboxTitle || "";
        if (lightboxDesc) lightboxDesc.textContent = trigger.dataset.lightboxDesc || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll(".lightbox-trigger").forEach(btn => {
        btn.addEventListener("click", () => openLightbox(btn));
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox?.classList.contains("open")) {
            closeLightbox();
        }
    });

    // 9. SMOOTH ANCHOR SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // 10. CONTACT FORM UX (character counter + submit button state)
    const msgInput = document.getElementById("contactMessage");
    const charCount = document.getElementById("charCount");
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");

    if (msgInput && charCount) {
        const updateCount = () => {
            charCount.textContent = `${msgInput.value.length} / 2000`;
        };
        msgInput.addEventListener("input", updateCount);
        updateCount();
    }

    if (contactForm && submitBtn) {
        contactForm.addEventListener("submit", () => {
            submitBtn.disabled = true;
            const span = submitBtn.querySelector("span");
            if (span) span.textContent = "Sending...";
        });
    }

    // 11. DYNAMIC FOOTER YEAR
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
