
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // ELEMENT HTML
    // =========================================

    const registerForm = document.getElementById("registerForm");

    const membershipCards = document.querySelectorAll(
        ".membership-card"
    );

    const formTitle = document.getElementById("formTitle");

    const emailInput = document.getElementById("email");
    const fullnameInput = document.getElementById("fullname");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    const agreementInput = document.getElementById("agreement");

    const registerMessage = document.getElementById("registerMessage");


    // =========================================
    // PILIHAN KEANGGOTAAN
    // =========================================

    let selectedMembership = "free";

    membershipCards.forEach(function (card) {

        card.addEventListener("click", function () {

            // Hapus class active dari semua kartu
            membershipCards.forEach(function (item) {
                item.classList.remove("active");
            });

            // Tambahkan active pada kartu yang dipilih
            card.classList.add("active");

            // Ambil jenis keanggotaan
            selectedMembership = card.dataset.type;

            // Ubah judul formulir
            if (selectedMembership === "free") {

                formTitle.textContent =
                    "Pendaftaran Anggota Gratis";

            } else if (selectedMembership === "ofc") {

                formTitle.textContent =
                    "Informasi Official Fan Club";

            }

        });

    });


    // =========================================
    // VALIDASI EMAIL
    // =========================================

    function validateEmail(email) {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);

    }


    // =========================================
    // VALIDASI PASSWORD
    // =========================================

    function validatePassword(password) {

        const minLength = password.length >= 8;
        const hasNumber = /[0-9]/.test(password);
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasSpecial = /[^A-Za-z0-9]/.test(password);

        return (
            minLength &&
            hasNumber &&
            hasUppercase &&
            hasLowercase &&
            hasSpecial
        );

    }


    // =========================================
    // PESAN VALIDASI
    // =========================================

    function showMessage(message, success = false) {

        registerMessage.textContent = message;

        registerMessage.style.color = success
            ? "#198754"
            : "#c8102e";

    }


    // =========================================
    // PROSES FORM PENDAFTARAN DEMO
    // =========================================

    registerForm.addEventListener("submit", function (event) {

        // Mencegah halaman berpindah
        event.preventDefault();

        // Ambil nilai input
        const email = emailInput.value.trim();
        const fullname = fullnameInput.value.trim();

        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        const agreement = agreementInput.checked;


        // -------------------------------------
        // VALIDASI DATA WAJIB
        // -------------------------------------

        if (!email || !fullname || !password || !confirmPassword) {

            showMessage(
                "Mohon lengkapi semua bagian yang wajib diisi."
            );

            return;

        }


        // -------------------------------------
        // VALIDASI EMAIL
        // -------------------------------------

        if (!validateEmail(email)) {

            showMessage(
                "Format email tidak valid."
            );

            emailInput.focus();

            return;

        }


        // -------------------------------------
        // VALIDASI PASSWORD
        // -------------------------------------

        if (!validatePassword(password)) {

            showMessage(
                "Password harus minimal 8 karakter dan mengandung huruf besar, huruf kecil, angka, serta karakter spesial."
            );

            passwordInput.focus();

            return;

        }


        // -------------------------------------
        // KONFIRMASI PASSWORD
        // -------------------------------------

        if (password !== confirmPassword) {

            showMessage(
                "Konfirmasi password tidak sesuai."
            );

            confirmPasswordInput.focus();

            return;

        }


        // -------------------------------------
        // VALIDASI PERSETUJUAN
        // -------------------------------------

        if (!agreement) {

            showMessage(
                "Silakan centang persetujuan terlebih dahulu."
            );

            agreementInput.focus();

            return;

        }


        // -------------------------------------
        // HASIL DEMO
        // -------------------------------------

        const membershipName =
            selectedMembership === "free"
                ? "Anggota Gratis"
                : "Official Fan Club";

        showMessage(
            "Validasi berhasil! Pilihan: " +
            membershipName +
            ". Ini hanya simulasi pendaftaran dan data tidak disimpan.",
            true
        );

        // Reset form
        registerForm.reset();

        // Kembalikan pilihan keanggotaan
        selectedMembership = "free";

        membershipCards.forEach(function (card) {

            card.classList.remove("active");

            if (card.dataset.type === "free") {
                card.classList.add("active");
            }

        });

        formTitle.textContent =
            "Pendaftaran Anggota Gratis";

    });


    // =========================================
    // HAPUS PESAN SAAT INPUT DIUBAH
    // =========================================

    registerForm.addEventListener("input", function () {

        registerMessage.textContent = "";

    });


    // =========================================
    // SELESAI
    // =========================================

    console.log(
        "JKT48 Registration Demo berhasil dijalankan."
    );

});
