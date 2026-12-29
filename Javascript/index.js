
const fs = require("fs");
const path = require("path");

// ==========================================
// KONFIGURASI FILE
// ==========================================

const source = "/mnt/data/Pasted text(2).txt";
const output = "/mnt/data/index_jkt48_fixed.html";

// ==========================================
// MEMBACA FILE HTML
// ==========================================

if (!fs.existsSync(source)) {
    throw new Error("File HTML sumber tidak ditemukan: " + source);
}

let html = fs.readFileSync(source, "utf8");

console.log("Membaca file Homepage JKT48...");

// ==========================================
// UPCOMING SHOWS & BIRTHDAY
// ==========================================

const replacement = `
    <!-- =====================================================
         UPCOMING SHOWS & BIRTHDAY
    ====================================================== -->

    <section class="upcoming">

        <div class="section-title">
            <span>JKT48</span>
            <h2>Upcoming Shows & Birthday</h2>
            <p>Temukan jadwal pertunjukan dan ulang tahun member JKT48.</p>
        </div>

        <div class="upcoming-container">

            <!-- THEATER -->
            <article class="show-card">

                <div class="show-date">
                    <span>03</span>
                    <small>NOV</small>
                </div>

                <div class="show-info">
                    <span class="show-category">THEATER</span>
                    <h3>JKT48 Theater</h3>
                    <p>Pertunjukan theater JKT48.</p>
                </div>

            </article>

            <!-- EVENT -->
            <article class="show-card">

                <div class="show-date">
                    <span>05</span>
                    <small>NOV</small>
                </div>

                <div class="show-info">
                    <span class="show-category">EVENT</span>
                    <h3>JKT48 Event</h3>
                    <p>Informasi event terbaru JKT48.</p>
                </div>

            </article>

            <!-- BIRTHDAY FREYA -->
            <article class="show-card birthday-card">

                <div class="show-date">
                    <span>13</span>
                    <small>FEB</small>
                </div>

                <div class="show-info">

                    <span class="show-category">BIRTHDAY</span>

                    <img
                        src="../Image/Gen 7/Freya Jayawardana.jpg"
                        alt="Freya Jayawardana"
                        class="birthday-image"
                        loading="lazy">

                    <h3>Freya Jayawardana</h3>
                    <p>Birthday Member</p>

                </div>

            </article>

        </div>

        <a href="../HTML/Schedule.html" class="section-button">
            Lihat Semua Schedule
        </a>

    </section>


`;

// Cari bagian Upcoming dan Official Fanclub
const upcomingPattern =
    /<!--\s*={3,}\s*UPCOMING SHOWS.*?<!--\s*={3,}\s*OFFICIAL FANCLUB.*?-->/is;

if (upcomingPattern.test(html)) {

    html = html.replace(
        upcomingPattern,
        replacement.trim()
    );

    console.log("[OK] Upcoming Shows berhasil diperbarui.");

} else {

    throw new Error(
        "Bagian Upcoming Shows / Official Fanclub tidak ditemukan. HTML tidak disimpan."
    );

}

// ==========================================
// LOGIN ICON NAVBAR
// ==========================================

const loginIcon = `
            <!-- LOGIN ICON -->
            <a href="../HTML/login.html"
               class="login-nav-icon"
               title="Login Anggota"
               aria-label="Login Anggota">

                <i class="fa-solid fa-circle-user"
                   aria-hidden="true"></i>

                <span>Login</span>

            </a>
`;

// Periksa apakah ikon sudah ada
if (html.includes('class="login-nav-icon"')) {

    console.log("[INFO] Ikon Login sudah tersedia.");

} else {

    // Cari penutup nav dengan atribut class sekalipun
    const navPattern = /(<nav\b[^>]*>)([\s\S]*?)(<\/nav>)/i;

    if (!navPattern.test(html)) {

        throw new Error(
            "Elemen NAV tidak ditemukan. Ikon Login tidak ditambahkan."
        );

    }

    // Masukkan ikon sebelum penutup NAV
    html = html.replace(
        navPattern,
        (match, opening, content, closing) => {
            return opening + content + loginIcon + "\n        " + closing;
        }
    );

    console.log("[OK] Ikon Login berhasil ditambahkan.");

}

// ==========================================
// VALIDASI HTML
// ==========================================

const checks = [
    {
        name: "Upcoming Shows",
        valid: html.includes("Upcoming Shows & Birthday")
    },
    {
        name: "Birthday Freya",
        valid: html.includes("Freya Jayawardana")
    },
    {
        name: "Login Icon",
        valid: html.includes('class="login-nav-icon"')
    },
    {
        name: "Schedule Link",
        valid: html.includes("../HTML/Schedule.html")
    }
];

console.log("\n========== VALIDASI ==========");

checks.forEach(check => {
    console.log(
        (check.valid ? "[OK] " : "[GAGAL] ") + check.name
    );
});

if (checks.some(check => !check.valid)) {
    throw new Error("Validasi gagal. File output tidak dibuat.");
}

// ==========================================
// MENYIMPAN FILE HTML
// ==========================================

fs.writeFileSync(output, html, "utf8");

console.log("\n====================================");
console.log(" HOMEPAGE JKT48 BERHASIL DIPERBAIKI");
console.log("====================================");

console.log("File sumber :", source);
console.log("File output :", output);

console.log("\nPerbaikan:");

console.log("1. Upcoming Shows diperbarui.");
console.log("2. Birthday Freya Jayawardana ditambahkan.");
console.log("3. Ikon Login Navbar diperiksa.");
console.log("4. Ikon Login tidak dibuat duplikat.");
console.log("5. Link Schedule diperiksa.");
console.log("6. Validasi HTML berhasil.");

console.log("====================================");
