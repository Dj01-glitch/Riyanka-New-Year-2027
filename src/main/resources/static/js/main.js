
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. CREATE THE CELESTIAL STAR FIELD
    // ==========================================

    const cosmos = document.getElementById("cosmos");

    if (cosmos) {
        for (let i = 0; i < 150; i++) {
            const star = document.createElement("span");

            star.className = "star";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";

            star.style.setProperty(
                "--duration",
                (2 + Math.random() * 5) + "s"
            );

            star.style.animationDelay =
                Math.random() * 5 + "s";

            if (Math.random() > 0.85) {
                star.style.width = "3px";
                star.style.height = "3px";
            }

            cosmos.appendChild(star);
        }
    }

    // Create stars on the introduction screen

    const introStars = document.querySelector(".intro-stars");

    if (introStars) {
        for (let i = 0; i < 100; i++) {
            const star = document.createElement("span");

            star.className = "star";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";

            star.style.setProperty(
                "--duration",
                (2 + Math.random() * 5) + "s"
            );

            star.style.animationDelay =
                Math.random() * 5 + "s";

            introStars.appendChild(star);
        }
    }


    // ==========================================
    // 2. ENTER THE BLESSING EXPERIENCE
    // ==========================================

    const enterButton = document.getElementById("enterButton");
    const skipButton = document.getElementById("skipIntro");

    const introScreen = document.getElementById("introScreen");
    const mainExperience = document.getElementById("mainExperience");

    let experienceStarted = false;

    function enterExperience() {

        // Prevent multiple clicks
        if (experienceStarted) {
            return;
        }

        experienceStarted = true;

        if (introScreen) {
            introScreen.classList.add("hide");

            window.setTimeout(() => {
                introScreen.style.display = "none";
            }, 1600);
        }

        if (mainExperience) {
            mainExperience.classList.add("visible");
        }

        startRevealObserver();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (enterButton) {
        enterButton.addEventListener("click", enterExperience);
    }

    // Skip Introduction uses the same transition

    if (skipButton) {
        skipButton.addEventListener("click", enterExperience);
    }


    // ==========================================
    // 3. COUNTDOWN TO NEW YEAR 2027
    // ==========================================

    function updateCountdown() {

        const countdown = document.getElementById("countdown");

        if (!countdown) {
            return;
        }

        // New Year in Indian Standard Time (UTC +05:30)
        const newYear = new Date("2027-01-01T00:00:00+05:30");

        const now = new Date();

        const difference = newYear.getTime() - now.getTime();

        if (difference <= 0) {

            countdown.innerHTML = `
                <div class="new-year-arrived">
                    <strong>2027 IS HERE ✨</strong>
                </div>
            `;

            return;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        const daysElement = document.getElementById("days");
        const hoursElement = document.getElementById("hours");
        const minutesElement = document.getElementById("minutes");
        const secondsElement = document.getElementById("seconds");

        if (daysElement) {
            daysElement.textContent = String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent = String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent = String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }
    }

    updateCountdown();

    window.setInterval(updateCountdown, 1000);


    // ==========================================
    // 4. REVEAL SECTIONS WHEN THEY ENTER VIEWPORT
    // ==========================================

    function startRevealObserver() {

        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(".section-reveal")
                .forEach(section => section.classList.add("revealed"));

            return;
        }

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observerInstance.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.12
            }
        );

        document.querySelectorAll(".section-reveal")
            .forEach(section => observer.observe(section));
    }


    // ==========================================
    // 5. SMOOTH NAVIGATION
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
