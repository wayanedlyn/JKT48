
/* =====================================================
   JKT48 FAN MADE WEBSITE
   SCHEDULE JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENT HTML
    const monthSelect = document.getElementById("month");
    const yearSelect = document.getElementById("year");

    const scheduleContainer = document.getElementById("schedule-container");
    const scheduleCards = document.querySelectorAll(".schedule-card");

    const emptySchedule = document.getElementById("empty-schedule");

    const prevButton = document.getElementById("prev-month");
    const nextButton = document.getElementById("next-month");

    const currentPeriod = document.getElementById("current-period");

    const categoryRadios = document.querySelectorAll(
        'input[name="schedule-type"]'
    );

    // NAMA BULAN
    const monthNames = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember"
    ];

    // PERIODE AWAL
    let selectedMonth = 10;
    let selectedYear = 2026;

    // KATEGORI AWAL
    let selectedCategory = "all";


    // =================================================
    // MENGAMBIL KATEGORI
    // =================================================

    function getSelectedCategory() {

        const selectedRadio = document.querySelector(
            'input[name="schedule-type"]:checked'
        );

        return selectedRadio ? selectedRadio.value : "all";
    }


    // =================================================
    // UPDATE TAMPILAN PERIODE
    // =================================================

    function updatePeriod() {

        currentPeriod.textContent =
            monthNames[selectedMonth] + " " + selectedYear;

        monthSelect.value = selectedMonth;
        yearSelect.value = selectedYear;
    }


    // =================================================
    // FILTER SCHEDULE
    // =================================================

    function filterSchedule() {

        let visibleCount = 0;

        selectedCategory = getSelectedCategory();

        scheduleCards.forEach(function (card) {

            const cardMonth = Number(card.dataset.month);
            const cardYear = Number(card.dataset.year);
            const cardType = card.dataset.type;

            const matchMonth = cardMonth === selectedMonth;
            const matchYear = cardYear === selectedYear;

            const matchCategory =
                selectedCategory === "all" ||
                selectedCategory === cardType;

            if (matchMonth && matchYear && matchCategory) {

                card.style.display = "flex";
                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        // TAMPILKAN EMPTY MESSAGE
        if (visibleCount === 0) {

            emptySchedule.hidden = false;

        } else {

            emptySchedule.hidden = true;

        }

        updatePeriod();
    }


    // =================================================
    // PILIH BULAN
    // =================================================

    monthSelect.addEventListener("change", function () {

        selectedMonth = Number(this.value);

        filterSchedule();

    });


    // =================================================
    // PILIH TAHUN
    // =================================================

    yearSelect.addEventListener("change", function () {

        selectedYear = Number(this.value);

        filterSchedule();

    });


    // =================================================
    // FILTER KATEGORI
    // =================================================

    categoryRadios.forEach(function (radio) {

        radio.addEventListener("change", function () {

            filterSchedule();

        });

    });


    // =================================================
    // BULAN SEBELUMNYA
    // =================================================

    prevButton.addEventListener("click", function () {

        selectedMonth--;

        if (selectedMonth < 0) {

            selectedMonth = 11;
            selectedYear--;

        }

        updateYearOptions();
        filterSchedule();

    });


    // =================================================
    // BULAN BERIKUTNYA
    // =================================================

    nextButton.addEventListener("click", function () {

        selectedMonth++;

        if (selectedMonth > 11) {

            selectedMonth = 0;
            selectedYear++;

        }

        updateYearOptions();
        filterSchedule();

    });


    // =================================================
    // UPDATE PILIHAN TAHUN
    // =================================================

    function updateYearOptions() {

        const existingYears = Array.from(yearSelect.options)
            .map(option => Number(option.value));

        if (!existingYears.includes(selectedYear)) {

            const newOption = document.createElement("option");

            newOption.value = selectedYear;
            newOption.textContent = selectedYear;

            yearSelect.appendChild(newOption);

        }

        yearSelect.value = selectedYear;
        monthSelect.value = selectedMonth;

    }


    // =================================================
    // INISIALISASI
    // =================================================

    updateYearOptions();
    filterSchedule();

});
