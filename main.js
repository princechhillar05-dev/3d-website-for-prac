// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    /* ==========================================================================
       Typing Effect
       ========================================================================== */
    const typingText = document.getElementById("typing-text");
    const roles = ["Software Engineer", "UI/UX Designer", "Creative Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 150;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 150;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typeDelay = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeDelay = 500; // Pause before new word
        }

        setTimeout(typeEffect, typeDelay);
    }

    // Start typing effect
    setTimeout(typeEffect, 1000);

    /* ==========================================================================
       Hero Animations
       ========================================================================== */
    const heroTl = gsap.timeline();
    
    heroTl.from(".hero-headline .static-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from(".hero-subtext", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.5")
    .from(".hero-text .btn", {
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)"
    }, "-=0.2")
    .from(".hero-visual", {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    }, "-=1");

    /* ==========================================================================
       Scroll Animations (ScrollTrigger)
       ========================================================================== */
    
    // Reveal Texts Reveal
    gsap.utils.toArray(".reveal-text").forEach(text => {
        gsap.from(text, {
            scrollTrigger: {
                trigger: text,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Fade Up Elements
    gsap.utils.toArray(".reveal-up").forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    // Timeline Animations
    gsap.utils.toArray(".timeline-item").forEach((item, index) => {
        const direction = item.classList.contains('reveal-slide-right') ? -50 : 50;
        
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            x: direction,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Timeline Line Progress (Parallax line)
    gsap.fromTo(".timeline-line", 
        { scaleY: 0, transformOrigin: "top" },
        {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".timeline-section",
                start: "top center",
                end: "bottom bottom",
                scrub: 1
            }
        }
    );

    /* ==========================================================================
       Circular Testimonials Logic
       ========================================================================== */
    const ctImages = document.querySelectorAll('.ct-image');
    const ctSlides = document.querySelectorAll('.ct-slide');
    const prevBtn = document.querySelector('.ct-prev');
    const nextBtn = document.querySelector('.ct-next');
    let ctIndex = 0;
    const ctLength = ctImages.length;
    let autoplayInterval;

    function updateTestimonials() {
        if (ctLength === 0) return;
        
        const ww = window.innerWidth;
        const gap = ww > 900 ? 80 : 40;
        const maxStickUp = gap * 0.8;

        ctImages.forEach((img, index) => {
            const isLeft = (ctIndex - 1 + ctLength) % ctLength === index;
            const isRight = (ctIndex + 1) % ctLength === index;

            if (index === ctIndex) {
                img.style.zIndex = 3;
                img.style.opacity = 1;
                img.style.transform = `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`;
            } else if (isLeft) {
                img.style.zIndex = 2;
                img.style.opacity = 0.8;
                img.style.transform = `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`;
            } else if (isRight) {
                img.style.zIndex = 2;
                img.style.opacity = 0.8;
                img.style.transform = `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`;
            } else {
                img.style.zIndex = 1;
                img.style.opacity = 0;
                img.style.transform = `translateX(0px) translateY(0px) scale(0.5) rotateY(0deg)`;
            }
        });

        ctSlides.forEach((slide, index) => {
            if (index === ctIndex) {
                slide.classList.add('active-slide');
            } else {
                slide.classList.remove('active-slide');
            }
        });
    }

    if (ctLength > 0) {
        updateTestimonials();
        window.addEventListener('resize', updateTestimonials);

        nextBtn.addEventListener('click', () => {
            ctIndex = (ctIndex + 1) % ctLength;
            updateTestimonials();
            resetAutoplay();
        });

        prevBtn.addEventListener('click', () => {
            ctIndex = (ctIndex - 1 + ctLength) % ctLength;
            updateTestimonials();
            resetAutoplay();
        });
        
        function resetAutoplay() {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(() => {
                ctIndex = (ctIndex + 1) % ctLength;
                updateTestimonials();
            }, 5000);
        }
        
        resetAutoplay();
    }
});
