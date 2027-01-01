
/* =====================================================
   JKT48 HISTORY WEBSITE
   KAPTEN, WAKIL KAPTEN DAN GENERAL MANAGER
   File: ../Javascript/kapten.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       1. KONFIGURASI TANGGAL
    ================================================= */

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const dateFormatter = new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });


    /* =================================================
       2. FORMAT TANGGAL
    ================================================= */

    function formatDate(date) {
        return dateFormatter.format(date);
    }


    /* =================================================
       3. VALIDASI TANGGAL
    ================================================= */

    function parseDate(dateString) {

        if (!dateString || dateString.trim() === "") {
            return null;
        }

        const date = new Date(dateString + "T00:00:00");

        if (isNaN(date.getTime())) {
            return null;
        }

        return date;
    }


    /* =================================================
       4. MENGHITUNG LAMA JABATAN
    ================================================= */

    function calculateDuration(startDate, endDate) {

        const start = parseDate(startDate);
        const end = endDate
            ? parseDate(endDate)
            : new Date(today);

        if (!start || !end || end < start) {
            return "Tanggal tidak valid";
        }

        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();
        let days = end.getDate() - start.getDate();

        // Koreksi jumlah hari
        if (days < 0) {

            months--;

            const previousMonth = new Date(
                end.getFullYear(),
                end.getMonth(),
                0
            );

            days += previousMonth.getDate();
        }

        // Koreksi jumlah bulan
        if (months < 0) {

            years--;

            months += 12;
        }

        const result = [];

        if (years > 0) {
            result.push(years + " tahun");
        }

        if (months > 0) {
            result.push(months + " bulan");
        }

        if (days > 0) {
            result.push(days + " hari");
        }

        if (result.length === 0) {
            return "Kurang dari 1 hari";
        }

        return result.join(" ");
    }


    /* =================================================
       5. MENGHITUNG GENERAL MANAGER
    ================================================= */

    function updateGeneralManager() {

        const cards = document.querySelectorAll(
            ".general-manager-card"
        );

        cards.forEach(function (card) {

            const startDate = card.dataset.start;
            const endDate = card.dataset.end;

            const durationElement =
                card.querySelector(".duration");

            if (!durationElement) {
                return;
            }

            if (!startDate) {

                durationElement.textContent =
                    "Tanggal mulai belum tersedia";

                return;
            }

            const start = parseDate(startDate);

            if (!start) {

                durationElement.textContent =
                    "Tanggal mulai tidak valid";

                return;
            }

            if (start > today) {

                durationElement.textContent =
                    "Masa jabatan belum dimulai";

                return;
            }

            if (endDate && endDate.trim() !== "") {

                const end = parseDate(endDate);

                if (!end || end < start) {

                    durationElement.textContent =
                        "Tanggal jabatan tidak valid";

                    return;
                }

                const duration = calculateDuration(
                    startDate,
                    endDate
                );

                durationElement.textContent =
                    "Lama Jabatan: " + duration;

                card.classList.add("finished-term");
                card.classList.remove("active-term");

            } else {

                const duration = calculateDuration(
                    startDate,
                    ""
                );

                durationElement.textContent =
                    "Masa Jabatan: " +
                    duration +
                    " (Masih Menjabat)";

                card.classList.add("active-term");
                card.classList.remove("finished-term");

            }

            updateStatusLabel(
                card,
                endDate,
                "General Manager Aktif",
                "Masa Jabatan Selesai"
            );

        });

    }


    /* =================================================
       6. MENGHITUNG KAPTEN JKT48
    ================================================= */

    function updateCaptainDuration() {

        const cards = document.querySelectorAll(
            ".captain-history .captain-card[data-start]"
        );

        cards.forEach(function (card) {

            updateCardDuration(
                card,
                "Kapten Aktif",
                "Masa Jabatan Selesai"
            );

        });

    }


    /* =================================================
       7. MENGHITUNG WAKIL KAPTEN JKT48
    ================================================= */

    function updateViceCaptainDuration() {

        const cards = document.querySelectorAll(
            ".vice-captain-card[data-start]"
        );

        cards.forEach(function (card) {

            updateCardDuration(
                card,
                "Wakil Kapten Aktif",
                "Masa Jabatan Selesai"
            );

        });

    }


    /* =================================================
       8. FUNGSI PERHITUNGAN KARTU
    ================================================= */

    function updateCardDuration(
        card,
        activeText,
        finishedText
    ) {

        const startDate = card.dataset.start;
        const endDate = card.dataset.end;

        const durationElement =
            card.querySelector(".duration");

        if (!durationElement) {
            return;
        }

        if (!startDate) {

            durationElement.textContent =
                "Tanggal mulai belum tersedia";

            return;
        }

        const start = parseDate(startDate);

        if (!start) {

            durationElement.textContent =
                "Tanggal mulai tidak valid";

            return;
        }

        if (start > today) {

            durationElement.textContent =
                "Masa jabatan belum dimulai";

            return;
        }

        // Jabatan sudah berakhir
        if (endDate && endDate.trim() !== "") {

            const end = parseDate(endDate);

            if (!end || end < start) {

                durationElement.textContent =
                    "Tanggal jabatan tidak valid";

                return;
            }

            const duration = calculateDuration(
                startDate,
                endDate
            );

            durationElement.textContent =
                "Lama Jabatan: " + duration;

            card.classList.add("finished-term");
            card.classList.remove("active-term");

            updateStatusLabel(
                card,
                activeText,
                finishedText,
                true
            );

        }

        // Jabatan masih berlangsung
        else {

            const duration = calculateDuration(
                startDate,
                ""
            );

            durationElement.textContent =
                "Masa Jabatan: " +
                duration +
                " (Masih Menjabat)";

            card.classList.add("active-term");
            card.classList.remove("finished-term");

            updateStatusLabel(
                card,
                activeText,
                finishedText,
                false
            );

        }

    }


    /* =================================================
       9. STATUS JABATAN
    ================================================= */

    function updateStatusLabel(
        card,
        activeText,
        finishedText,
        isFinished
    ) {

        // Mendukung pemanggilan dengan tanggal akhir
        // dari fungsi General Manager
        if (typeof isFinished === "string") {

            const end = parseDate(isFinished);

            isFinished = end && end < today;

        }

        let statusElement =
            card.querySelector(".term-status");

        if (!statusElement) {

            statusElement = document.createElement("span");

            statusElement.className = "term-status";

            const heading = card.querySelector("h3");

            if (heading) {

                heading.insertAdjacentElement(
                    "afterend",
                    statusElement
                );

            }

        }

        if (!statusElement) {
            return;
        }

        statusElement.textContent =
            isFinished ? finishedText : activeText;

        statusElement.classList.toggle(
            "status-active",
            !isFinished
        );

        statusElement.classList.toggle(
            "status-finished",
            isFinished
        );

    }


    /* =================================================
       10. STATUS KAPTEN KE-7 FREYA
    ================================================= */

    function updateFreyaStatus() {

        const freyaCard = document.querySelector(
            '.captain-history .captain-card[data-start="2025-12-28"]'
        );

        if (!freyaCard) {
            return;
        }

        const start = parseDate(freyaCard.dataset.start);

        if (!start) {
            return;
        }

        if (start <= today && !freyaCard.dataset.end) {

            freyaCard.classList.add("active-term");

        }

    }


    /* =================================================
       11. ANIMASI KARTU
    ================================================= */

    function initializeCardAnimation() {

        const cards = document.querySelectorAll(
            ".card, .captain-card"
        );

        if (!("IntersectionObserver" in window)) {

            cards.forEach(function (card) {

                card.classList.add("show-card");

            });

            return;
        }

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "show-card"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        cards.forEach(function (card) {

            card.classList.add("hidden-card");

            observer.observe(card);

        });

    }


    /* =================================================
       12. NAVIGASI AKTIF
    ================================================= */

    function updateActiveNavigation() {

        const currentPage = window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        const links = document.querySelectorAll(
            ".nav-menu a"
        );

        links.forEach(function (link) {

            const linkPage = link.getAttribute("href")
                .split("/")
                .pop()
                .toLowerCase();

            if (linkPage === currentPage) {

                link.classList.add("active");

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                link.classList.remove("active");

                link.removeAttribute("aria-current");

            }

        });

    }


    /* =================================================
       13. EFEK NAVBAR SAAT SCROLL
    ================================================= */

    function initializeNavbar() {

        const navbar = document.querySelector(
            ".nav-menu"
        );

        if (!navbar) {
            return;
        }

        function handleScroll() {

            navbar.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );

        }

        window.addEventListener(
            "scroll",
            handleScroll,
            { passive: true }
        );

        handleScroll();

    }


    /* =================================================
       14. TAHUN FOOTER OTOMATIS
    ================================================= */

    function updateFooterYear() {

        const footerText = document.querySelector(
            "footer .footer-content p:last-child"
        );

        if (!footerText) {
            return;
        }

        footerText.innerHTML =
            "&copy; " +
            new Date().getFullYear() +
            " JKT48 History. All Rights Reserved.";

    }


    /* =================================================
       15. UPDATE SEMUA PERHITUNGAN
    ================================================= */

    function updateAllDuration() {

        updateGeneralManager();

        updateCaptainDuration();

        updateViceCaptainDuration();

        updateFreyaStatus();

    }


    /* =================================================
       16. JALANKAN SEMUA FITUR
    ================================================= */

    updateAllDuration();

    initializeCardAnimation();

    updateActiveNavigation();

    initializeNavbar();

    updateFooterYear();


    /* =================================================
       17. PERBARUI PERHITUNGAN SETIAP MENIT
    ================================================= */

    setInterval(function () {

        const currentDate = new Date();

        currentDate.setHours(0, 0, 0, 0);

        today.setTime(currentDate.getTime());

        updateAllDuration();

    }, 60000);


    /* =================================================
       18. PESAN CONSOLE
    ================================================= */

    console.log(
        "========================================="
    );

    console.log(
        "JKT48 HISTORY WEBSITE"
    );

    console.log(
        "Kapten dan Wakil Kapten JKT48"
    );

    console.log(
        "Perhitungan masa jabatan berhasil dijalankan."
    );

    console.log(
        "========================================="

    );

});
