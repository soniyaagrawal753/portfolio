/* =========================================
   SONIYA AGRAWAL — CHOREOGRAPHED ANIMATIONS
   GSAP + ScrollTrigger (Zero Transform Conflicts)
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll(".reveal, .proj-reveal-left, .proj-reveal-right");

    function showAllImmediately() {
        document.querySelectorAll(".hero-anim, .reveal, .proj-reveal-left, .proj-reveal-right").forEach(el => {
            el.classList.add("is-visible");
            el.style.opacity = "1";
            el.style.transform = "none";
        });
    }

    function useObserverFallback() {
        document.querySelectorAll(".hero-anim").forEach(el => el.classList.add("is-visible"));
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => observer.observe(el));
    }

    if (prefersReducedMotion) {
        showAllImmediately();
        return;
    }

    if (!window.gsap || !window.ScrollTrigger) {
        useObserverFallback();
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // 1. HERO ENTRANCE (uses .hero-anim, separate from ScrollTrigger .reveal)
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTl
        .from(".site-header", {
            y: -30,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform"
        })
        .fromTo(".hero-anim",
            { y: 28, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.09,
                clearProps: "transform"
            },
            "-=0.4"
        )
        .from(".hero-avatar-stage", {
            scale: 0.9,
            y: 35,
            opacity: 0,
            duration: 0.95,
            ease: "back.out(1.25)",
            clearProps: "transform"
        }, "-=0.65")
        .from(".float-chip", {
            scale: 0.6,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: "back.out(1.7)",
            clearProps: "transform"
        }, "-=0.45")
        .from(".speech-bubble", {
            y: 16,
            scale: 0.88,
            opacity: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
            clearProps: "transform"
        }, "-=0.35");

    // 2. ABOUT ME CHOREOGRAPHED ENTRANCE
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
        const aboutTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
                trigger: aboutSection,
                start: "top 78%",
                once: true
            }
        });

        aboutTl
            .from(".photo-card-wrap", {
                x: -44,
                scale: 0.94,
                opacity: 0,
                duration: 0.9,
                clearProps: "transform"
            })
            .from(".photo-stat-badge", {
                scale: 0.5,
                opacity: 0,
                stagger: 0.15,
                duration: 0.55,
                ease: "back.out(1.9)",
                clearProps: "transform"
            }, "-=0.45")
            .from(".about-content .section-title, .about-lead, .about-body", {
                y: 22,
                opacity: 0,
                stagger: 0.1,
                duration: 0.65,
                clearProps: "transform"
            }, "-=0.75")
            .from(".edu-item", {
                x: 34,
                opacity: 0,
                stagger: 0.12,
                duration: 0.6,
                clearProps: "transform"
            }, "-=0.35")
            .from(".about-tags span", {
                y: 16,
                scale: 0.88,
                opacity: 0,
                stagger: 0.07,
                duration: 0.45,
                ease: "back.out(1.6)",
                clearProps: "transform"
            }, "-=0.25");
    }

    // 3. SECTION SCROLL REVEALS (single clean ScrollTrigger per .reveal)
    ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform"
            });
        }
    });

    // 2b. ALTERNATING PROJECT SHOWCASE ENTRANCES
    gsap.utils.toArray(".proj-reveal-left, .proj-reveal-right").forEach(card => {
        const fromX = card.classList.contains("proj-reveal-left") ? -42 : 42;
        gsap.fromTo(card,
            { opacity: 0, x: fromX, y: 26, scale: 0.975 },
            {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                    trigger: card,
                    start: "top 86%",
                    once: true
                }
            }
        );
    });

    // 3. REFRESH AFTER ALL IMAGES LOAD
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
});
