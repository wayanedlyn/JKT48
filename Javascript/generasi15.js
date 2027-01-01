
/* ==========================================================
   JKT48 FAN WEBSITE
   GENERASI 15 - JAVASCRIPT
   File: generasi15.js
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       1. KONFIGURASI TANGGAL AUDISI
    ========================================== */

    const registrationStart = new Date("2026-11-15T00:00:00+08:00");

    const registrationEnd = new Date("2027-01-03T23:59:59+08:00");

    const registrationBadge = document.getElementById("registrationBadge");

    const registrationDescription = document.getElementById("registrationDescription");

    const countdownMessage = document.getElementById("countdownMessage");


    /* ==========================================
       2. ELEMEN COUNTDOWN
    ========================================== */

    const daysElement = document.getElementById("days");

    const hoursElement = document.getElementById("hours");

    const minutesElement = document.getElementById("minutes");

    const secondsElement = document.getElementById("seconds");


    /* ==========================================
       3. FORMAT ANGKA COUNTDOWN
    ========================================== */

    function formatNumber(number) {
        return String(number).padStart(2, "0");
    }


    /* ==========================================
       4. UPDATE STATUS PENDAFTARAN
    ========================================== */

    function updateRegistrationStatus() {

        const now = Date.now();

        if (!registrationBadge || !registrationDescription) {
            return;
        }

        // BELUM DIBUKA
        if (now < registrationStart.getTime()) {

            registrationBadge.textContent = "BELUM DIBUKA";

            registrationBadge.className = "status-badge";

            registrationDescription.textContent =
                "Pendaftaran audisi Generasi 15 belum dimulai. Periode pendaftaran dimulai pada 15 November 2026.";

        }

        // PENDAFTARAN DIBUKA
        else if (now <= registrationEnd.getTime()) {

            registrationBadge.textContent = "PENDAFTARAN DIBUKA";

            registrationBadge.className = "status-badge open";

            registrationDescription.textContent =
                "Periode pendaftaran Generasi 15 sedang berlangsung hingga 3 Januari 2027.";

        }

        // PENDAFTARAN DITUTUP
        else {

            registrationBadge.textContent = "PENDAFTARAN DITUTUP";

            registrationBadge.className = "status-badge closed";

            registrationDescription.textContent =
                "Periode pendaftaran Generasi 15 telah berakhir pada 3 Januari 2027. Pantau informasi resmi JKT48 untuk pengumuman selanjutnya.";

        }

    }


    /* ==========================================
       5. UPDATE COUNTDOWN
    ========================================== */

    function updateCountdown() {

        const now = Date.now();

        const distance = registrationEnd.getTime() - now;

        if (
            !daysElement ||
            !hoursElement ||
            !minutesElement ||
            !secondsElement
        ) {
            return;
        }

        // Jika pendaftaran belum ditutup
        if (distance > 0) {

            const days = Math.floor(
                distance / (1000 * 60 * 60 * 24)
            );

            const hours = Math.floor(
                (distance % (1000 * 60 * 60 * 24)) /
                (1000 * 60 * 60)
            );

            const minutes = Math.floor(
                (distance % (1000 * 60 * 60)) /
                (1000 * 60)
            );

            const seconds = Math.floor(
                (distance % (1000 * 60)) / 1000
            );

            daysElement.textContent = formatNumber(days);

            hoursElement.textContent = formatNumber(hours);

            minutesElement.textContent = formatNumber(minutes);

            secondsElement.textContent = formatNumber(seconds);

            if (countdownMessage) {

                countdownMessage.textContent =
                    "Batas akhir pendaftaran: 3 Januari 2027.";

            }

        }

        // Jika pendaftaran sudah berakhir
        else {

            daysElement.textContent = "00";

            hoursElement.textContent = "00";

            minutesElement.textContent = "00";

            secondsElement.textContent = "00";

            if (countdownMessage) {

                countdownMessage.textContent =
                    "Masa pendaftaran Generasi 15 telah berakhir pada 3 Januari 2027.";

            }

        }

    }


    /* ==========================================
       6. JALANKAN COUNTDOWN DAN STATUS
    ========================================== */

    function updateAuditionInformation() {

        updateRegistrationStatus();

        updateCountdown();

    }

    // Jalankan langsung ketika halaman dibuka
    updateAuditionInformation();

    // Perbarui setiap satu detik
    const countdownInterval = setInterval(
        updateAuditionInformation,
        1000
    );


    /* ==========================================
       7. NAVBAR SCROLL EFFECT
    ========================================== */

    const navbar = document.querySelector(".navbar");

    function handleNavbarScroll() {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.classList.add("navbar-scrolled");

        } else {

            navbar.classList.remove("navbar-scrolled");

        }

    }

    window.addEventListener("scroll", handleNavbarScroll);

    handleNavbarScroll();


    /* ==========================================
       8. ACTIVE NAVIGATION
    ========================================== */

    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {

        const linkPath = new URL(
            link.href,
            window.location.href
        ).pathname;

        const currentPath = window.location.pathname;

        if (linkPath === currentPath) {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        }

    });


    /* ==========================================
       9. SMOOTH SCROLL
    ========================================== */

    const scrollLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    scrollLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ==========================================
       10. SCROLL REVEAL ANIMATION
    ========================================== */

    const revealElements = document.querySelectorAll(
        ".section-title, " +
        ".status-card, " +
        ".countdown-box, " +
        ".about-image, " +
        ".about-content, " +
        ".requirement-card, " +
        ".process-card, " +
        ".registration-cta-content, " +
        ".faq-item"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        revealElements.forEach(function (element) {
            element.style.opacity = "1";
            element.style.transform = "none";
        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            element.style.opacity = "0";

            element.style.transform = "translateY(30px)";

            element.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

        });

        if ("IntersectionObserver" in window) {

            const revealObserver = new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.style.opacity = "1";

                            entry.target.style.transform =
                                "translateY(0)";

                            observer.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );

            revealElements.forEach(function (element) {
                revealObserver.observe(element);
            });

        } else {

            revealElements.forEach(function (element) {
                element.style.opacity = "1";
                element.style.transform = "none";
            });

        }

    }


    /* ==========================================
       11. FAQ ACCORDION
    ========================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {

                        otherItem.open = false;

                    }

                });

            }

        });

    });


    /* ==========================================
       12. IMAGE ERROR HANDLING
    ========================================== */

    const images = document.querySelectorAll("img");

    images.forEach(function (image) {

        image.addEventListener("error", function () {

            image.classList.add("image-error");

            image.alt = "Gambar tidak dapat dimuat";

            console.warn(
                "Gambar gagal dimuat:",
                image.src
            );

        });

    });


    /* ==========================================
       13. TAHUN FOOTER OTOMATIS
    ========================================== */

    const footerBottom = document.querySelector(".footer-bottom");

    if (footerBottom) {

        const footerParagraphs = footerBottom.querySelectorAll("p");

        if (footerParagraphs.length > 0) {

            footerParagraphs[0].innerHTML =
                "&copy; " +
                new Date().getFullYear() +
                " JKT48 Fan Website";

        }

    }


    /* ==========================================
       14. TOMBOL LOGIN
    ========================================== */

    const loginButton = document.querySelector(".nav-login a");

    if (loginButton) {

        loginButton.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-2px)";

        });

        loginButton.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    }


    /* ==========================================
       15. EFEK HOVER CARD
    ========================================== */

    const cards = document.querySelectorAll(
        ".requirement-card, .process-card, .countdown-box"
    );

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            this.classList.add("card-hover");

        });

        card.addEventListener("mouseleave", function () {

            this.classList.remove("card-hover");

        });

    });


    /* ==========================================
       16. REGISTRATION BUTTON
    ========================================== */

    const registrationButton = document.querySelector(
        ".registration-button"
    );

    if (registrationButton) {

        registrationButton.addEventListener("click", function () {

            console.info(
                "Membuka website resmi JKT48."
            );

        });

    }


    /* ==========================================
       17. CONSOLE INFORMATION
    ========================================== */

    console.log(
        "%c JKT48 FAN WEBSITE ",
        "background: #ec2175; color: white; font-size: 18px; font-weight: bold; padding: 10px;"
    );

    console.log(
        "%c GENERASI 15 - OPEN AUDITION ",
        "color: #ec2175; font-size: 14px; font-weight: bold;"
    );

    console.log(
        "Periode pendaftaran: 15 November 2026 - 3 Januari 2027"
    );

});
