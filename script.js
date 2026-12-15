
document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero");
    const heroContent = document.querySelector(".hero-content");
    const about = document.querySelector(".about-slide");

    const aboutElements = [
        document.querySelector(".about-name"),
        document.querySelector(".about-label"),
        document.querySelector(".about-content h2"),
        document.querySelector(".about-description")
    ].filter(Boolean);

    if (!hero || !heroContent || !about || !aboutElements.length) return;

    function updateScrollAnimation() {

        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;

        // HERO SCROLL ANIMATION

        const progress = Math.min(
            Math.max(scrollY / (heroHeight * 0.8), 0),
            1
        );

        heroContent.style.setProperty("--scroll-progress", progress);


        // ABOUT LEFT-TO-RIGHT ANIMATION

        const aboutTop = about.getBoundingClientRect().top;

        const reveal = Math.min(
            Math.max(
                (window.innerHeight - aboutTop) /
                (window.innerHeight * 0.65),
                0
            ),
            1
        );

        aboutElements.forEach((element, index) => {

            const delay = index * 0.18;

            const elementProgress = Math.min(
                Math.max(
                    (reveal - delay) / (1 - delay),
                    0
                ),
                1
            );

            element.style.opacity = elementProgress;

            element.style.transform =
                `translateX(${60 * (1 - elementProgress)}px)`;

        });

    }

    window.addEventListener("scroll", updateScrollAnimation, {
        passive: true
    });

    window.addEventListener("resize", updateScrollAnimation);

    updateScrollAnimation();

});


/* CAREER OBJECTIVE REPEAT SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", () => {

    const careerElements = document.querySelectorAll(
        ".career-content > .section-label, " +
        ".career-content > h2, " +
        ".career-content > .career-description, " +
        ".career-content > .career-interests"
    );

    const careerObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

            } else {

                entry.target.classList.remove("is-visible");

            }

        });

    }, {
        threshold: 0.2
    });

    careerElements.forEach((element, index) => {

        element.style.transitionDelay = `${index * 0.15}s`;

        careerObserver.observe(element);

    });

});

/* INTERNSHIP SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", () => {

    const internshipSection = document.querySelector(".internship-slide");

    if (!internshipSection) return;

    const internshipElements = internshipSection.querySelectorAll(
        ".section-label, h2, .internship-intro, .internship-card"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
            } else {
                entry.target.classList.remove("is-visible");
            }

        });

    }, {
        threshold: 0.1
    });

    internshipElements.forEach((element, index) => {
        element.style.transitionDelay = `${index * 0.12}s`;
        observer.observe(element);
    });

});
