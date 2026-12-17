// ========================================
// JKT48 FAN WEBSITE - NEWS JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // MOBILE MENU
    // ========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const menuIcon = menuToggle ? menuToggle.querySelector("i") : null;

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            // Ubah icon bars menjadi X
            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars");
                menuIcon.classList.toggle("fa-xmark");
            }

        });


        // Tutup menu ketika salah satu link diklik
        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                if (menuIcon) {
                    menuIcon.classList.remove("fa-xmark");
                    menuIcon.classList.add("fa-bars");
                }

            });

        });


        // Tutup menu jika klik di luar navbar
        document.addEventListener("click", function (event) {

            const isClickInsideMenu =
                navMenu.contains(event.target);

            const isClickOnToggle =
                menuToggle.contains(event.target);

            if (!isClickInsideMenu && !isClickOnToggle) {

                navMenu.classList.remove("active");

                if (menuIcon) {
                    menuIcon.classList.remove("fa-xmark");
                    menuIcon.classList.add("fa-bars");
                }

            }

        });

    }


    // ========================================
    // PAGINATION
    // ========================================

    const newsCards = document.querySelectorAll(".news-card");
    const pageButtons = document.querySelectorAll(
        ".page-btn:not(.prev):not(.next)"
    );

    const prevButton = document.querySelector(".page-btn.prev");
    const nextButton = document.querySelector(".page-btn.next");

    const newsList = document.querySelector(".news-list");

    let currentPage = 1;

    // Jumlah berita per halaman
    const newsPerPage = 4;

    // Total halaman berdasarkan jumlah berita
    const totalPages = Math.ceil(
        newsCards.length / newsPerPage
    );


    // ========================================
    // SHOW PAGE
    // ========================================

    function showPage(page) {

        // Validasi halaman
        if (page < 1) {
            page = 1;
        }

        if (page > totalPages) {
            page = totalPages;
        }

        currentPage = page;


        // Sembunyikan semua card
        newsCards.forEach(function (card) {

            card.style.display = "none";

            card.style.animation = "none";

        });


        // Hitung berita yang ditampilkan
        const start =
            (currentPage - 1) * newsPerPage;

        const end =
            start + newsPerPage;


        // Tampilkan berita sesuai halaman
        newsCards.forEach(function (card, index) {

            if (index >= start && index < end) {

                card.style.display = "grid";

                // Reset animation
                setTimeout(function () {

                    card.style.animation =
                        "fadeUp 0.6s ease forwards";

                }, 50);

            }

        });


        // ========================================
        // UPDATE ACTIVE BUTTON
        // ========================================

        pageButtons.forEach(function (button) {

            button.classList.remove("active");

            if (
                Number(button.textContent.trim()) ===
                currentPage
            ) {

                button.classList.add("active");

            }

        });


        // ========================================
        // PREVIOUS BUTTON
        // ========================================

        if (prevButton) {

            prevButton.disabled =
                currentPage === 1;

            prevButton.style.opacity =
                currentPage === 1 ? "0.4" : "1";

            prevButton.style.cursor =
                currentPage === 1
                    ? "not-allowed"
                    : "pointer";

        }


        // ========================================
        // NEXT BUTTON
        // ========================================

        if (nextButton) {

            nextButton.disabled =
                currentPage === totalPages;

            nextButton.style.opacity =
                currentPage === totalPages
                    ? "0.4"
                    : "1";

            nextButton.style.cursor =
                currentPage === totalPages
                    ? "not-allowed"
                    : "pointer";

        }


        // ========================================
        // SCROLL TO NEWS
        // ========================================

        if (newsList) {

            const newsPosition =
                newsList.getBoundingClientRect().top +
                window.pageYOffset -
                100;

            window.scrollTo({
                top: newsPosition,
                behavior: "smooth"
            });

        }

    }


    // ========================================
    // PAGE NUMBER CLICK
    // ========================================

    pageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const page =
                Number(button.textContent.trim());

            // Jika halaman tersedia
            if (page <= totalPages) {
                showPage(page);
            }

        });

    });


    // ========================================
    // PREVIOUS BUTTON CLICK
    // ========================================

    if (prevButton) {

        prevButton.addEventListener("click", function () {

            if (currentPage > 1) {

                showPage(currentPage - 1);

            }

        });

    }


    // ========================================
    // NEXT BUTTON CLICK
    // ========================================

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            if (currentPage < totalPages) {

                showPage(currentPage + 1);

            }

        });

    }


    // ========================================
    // INITIAL PAGE
    // ========================================

    showPage(1);


    // ========================================
    // READ MORE
    // ========================================

    const readMoreButtons =
        document.querySelectorAll(".read-more");

    readMoreButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            // Sementara cegah href="#"
            event.preventDefault();

            const newsCard =
                button.closest(".news-card");

            const title =
                newsCard.querySelector("h3").textContent;

            console.log(
                "Membuka berita:",
                title
            );

        });

    });


    // ========================================
    // KEYBOARD PAGINATION
    // ========================================

    document.addEventListener("keydown", function (event) {

        // Jangan aktif jika sedang mengetik
        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA"
        ) {
            return;
        }

        // Arrow Right
        if (
            event.key === "ArrowRight" &&
            currentPage < totalPages
        ) {

            showPage(currentPage + 1);

        }

        // Arrow Left
        if (
            event.key === "ArrowLeft" &&
            currentPage > 1
        ) {

            showPage(currentPage - 1);

        }

    });


    // ========================================
    // NAVBAR SHADOW ON SCROLL
    // ========================================

    const navbar =
        document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (!navbar) return;

        if (window.scrollY > 30) {

            navbar.style.boxShadow =
                "0 5px 20px rgba(0, 0, 0, 0.08)";

        } else {

            navbar.style.boxShadow =
                "none";

        }

    });

});