// Simplified Preloader - Frontend Only, No Backend
document.addEventListener("DOMContentLoaded", () => {

    // ========== PRELOADER (Simple & Reliable) ==========
    const loaderProgress = document.getElementById("loader-progress");
    const loaderPercent = document.getElementById("loader-percent");

    let progress = 0;

    // Animate progress bar smoothly
    const progressInterval = setInterval(() => {
        if (progress < 90) {
            progress += Math.random() * 30;
            if (progress > 90) progress = 90;
        }

        if (loaderPercent) loaderPercent.textContent = Math.floor(progress);
        if (loaderProgress) loaderProgress.style.width = progress + "%";
    }, 200);

    // Function to finish preloader
    const finishPreloader = () => {
        clearInterval(progressInterval);
        progress = 100;

        if (loaderPercent) loaderPercent.textContent = "100";
        if (loaderProgress) loaderProgress.style.width = "100%";

        // Hide preloader smoothly
        setTimeout(() => {
            document.body.classList.remove('loading');
            const preloader = document.querySelector('.preloader');
            if (preloader) {
                preloader.style.opacity = '0';
                preloader.style.transition = 'opacity 0.5s ease-out';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }

            // Trigger animations
            triggerAllAnimations();
        }, 300);
    };

    // Auto-finish after 1.5 seconds (minimum visible loader time)
    const minLoaderDuration = 1500;
    const startTime = performance.now();

    // Finish preloader shortly after DOM ready; avoids waiting for full image/font load.
    setTimeout(finishPreloader, minLoaderDuration);

    window.addEventListener('load', () => {
        const elapsed = performance.now() - startTime;
        const wait = Math.max(0, minLoaderDuration - elapsed);
        setTimeout(finishPreloader, wait);
    });


    // ========== ALL ANIMATIONS ==========
    const triggerAllAnimations = () => {
        if (typeof gsap === 'undefined') return;

        // Hero animations
        gsap.from('.hero-title', {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from('.hero-subtitle', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 0.2,
            ease: "power3.out"
        });

        gsap.from('.hero-cta', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 0.4,
            ease: "power3.out"
        });

        // Service cards
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.from(".service-card", {
                scrollTrigger: {
                    trigger: ".services",
                    start: "top 70%",
                },
                y: 50,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out"
            });
        }

        // Scroll fade-ins
        const fadeElements = gsap.utils.toArray('.section-title, .section-subtitle, .convert-desc, .stat-item, .pricing-card');
        fadeElements.forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
                y: 30,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });
    };


    // ========== CUSTOM CURSOR ==========
    const cursor = document.querySelector('.cursor-glow');

    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = (e.clientX - 200) + 'px';
            cursor.style.top = (e.clientY - 200) + 'px';
            cursor.style.opacity = '1';
        });

        const interactiveElements = document.querySelectorAll('a, button, .service-card, .project-panel');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '600px';
                cursor.style.height = '600px';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '400px';
                cursor.style.height = '400px';
            });
        });
    }


    // ========== NAVBAR ==========
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // ========== MOBILE MENU ==========
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuBtn.querySelector('i').setAttribute('data-lucide', 'menu');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            });
        });
    }


    // ========== SERVICE CARDS ==========
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".service-card"), {
            max: 5,
            speed: 400,
            glare: false,
            "max-glare": 0.1,
        });
    }

    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });


    // ========== CREATIVE SECTION ==========
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        const creativeItems = gsap.utils.toArray('.creative-item');
        creativeItems.forEach((item) => {
            ScrollTrigger.create({
                trigger: item,
                start: "top 60%",
                end: "top 40%",
                toggleClass: "active",
            });
        });
    }


    // ========== HORIZONTAL SCROLL ==========
    const projectsContainer = document.querySelector(".horizontal-scroll-container");
    const projectsTrack = document.getElementById("projects-track");

    if (projectsContainer && projectsTrack && typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.matchMedia().add("(min-width: 769px)", () => {
            gsap.to(projectsTrack, {
                x: () => -(projectsTrack.scrollWidth - window.innerWidth),
                ease: "none",
                scrollTrigger: {
                    trigger: projectsContainer,
                    pin: true,
                    scrub: 1,
                    end: () => "+=" + (projectsTrack.scrollWidth - window.innerWidth)
                }
            });

            const parallaxImgs = gsap.utils.toArray(".parallax-img");
            parallaxImgs.forEach((img) => {
                gsap.to(img, {
                    x: -100,
                    ease: "none",
                    scrollTrigger: {
                        trigger: projectsContainer,
                        scrub: 1,
                        start: "top top",
                        end: () => "+=" + (projectsTrack.scrollWidth - window.innerWidth)
                    }
                });
            });
        });
    }


    // ========== LENIS SMOOTH SCROLL ==========
    if (typeof Lenis !== 'undefined') {
        try {
            const lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                direction: 'vertical',
                smooth: true,
            });

            if (typeof ScrollTrigger !== 'undefined') {
                lenis.on('scroll', ScrollTrigger.update);
            }

            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });
        } catch(e) {
            console.warn('Lenis error:', e);
        }
    }


    // ========== INITIALIZE LUCIDE ICONS ==========
    if (typeof lucide !== 'undefined') {
        try {
            lucide.createIcons();
        } catch(e) {
            console.warn('Lucide error:', e);
        }
    }


    // ========== REFRESH SCROLL TRIGGERS ==========
    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
    }
});
