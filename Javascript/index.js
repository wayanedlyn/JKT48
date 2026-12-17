
const fs = require("fs");

// ==========================================
// FILE HOMEPAGE
// ==========================================

const source = "/mnt/data/Pasted text(2).txt";
let html = fs.readFileSync(source, "utf8");

// ==========================================
// UPCOMING SHOWS & BIRTHDAY
// ==========================================

const replacement = `    <!-- =====================================================
         UPCOMING SHOWS & BIRTHDAY
    ====================================================== -->
    <section class="upcoming">

        <div class="section-title">
            <span>JKT48</span>
            <h2>Upcoming Shows & Birthday</h2>
            <p>Temukan jadwal pertunjukan dan ulang tahun member JKT48.</p>
        </div>

        <div class="upcoming-container">

            <div class="show-card">
                <div class="show-date">
                    <span>03</span>
                    <small>NOV</small>
                </div>

                <div class="show-info">
                    <span class="show-category">THEATER</span>
                    <h3>JKT48 Theater</h3>
                    <p>Pertunjukan theater JKT48</p>
                </div>
            </div>

            <div class="show-card">
                <div class="show-date">
                    <span>05</span>
                    <small>NOV</small>
                </div>

                <div class="show-info">
                    <span class="show-category">EVENT</span>
                    <h3>JKT48 Event</h3>
                    <p>Informasi event terbaru</p>
                </div>
            </div>

            <div class="show-card birthday-card">
                <div class="show-date">
                    <span>13</span>
                    <small>FEB</small>
                </div>

                <div class="show-info">
                    <span class="show-category">BIRTHDAY</span>

                    <img
                        src="../Image/Gen 7/Freya Jayawardana.jpg"
                        alt="Freya Jayawardana"
                        class="birthday-image">

                    <h3>Freya Jayawardana</h3>
                    <p>Birthday Member</p>
                </div>
            </div>

        </div>

        <a href="../HTML/Schedule.html" class="section-button">
            Lihat Semua Schedule
        </a>

    </section>


`;

const pattern =
    /    <!-- =====================================================\s*UPCOMING SHOWS.*?    <!-- =====================================================\s*OFFICIAL FANCLUB/s;

if (!pattern.test(html)) {
    throw new Error(
        "Bagian Upcoming Shows tidak ditemukan. File tidak diubah."
    );
}

html = html.replace(
    pattern,
    replacement + `    <!-- =====================================================
         OFFICIAL FANCLUB`
);

// ==========================================
// LOGIN ICON NAVBAR
// ==========================================

const loginIcon = `
            <!-- LOGIN ICON -->
            <a href="login.html"
               class="login-nav-icon"
               title="Login Anggota"
               aria-label="Login Anggota">

                <i class="fa-solid fa-circle-user"></i>

            </a>
`;

// Cek apakah ikon login sudah tersedia
if (!html.includes('class="login-nav-icon"')) {

    if (/<nav>/i.test(html)) {
        // Masukkan ikon sebelum penutup navbar pertama
        html = html.replace(/<\/nav>/i, loginIcon + "\n        </nav>");
    } else {
        throw new Error(
            "Tag </nav> tidak ditemukan. Ikon login belum ditambahkan."
        );
    }

} else {
    console.log("Ikon login sudah tersedia, tidak ditambahkan ulang.");
}

// ==========================================
// OUTPUT
// ==========================================

const output = "/mnt/data/index_jkt48_fixed.html";

fs.writeFileSync(output, html, "utf8");

console.log("====================================");
console.log("Homepage JKT48 berhasil diperbaiki!");
console.log("File:", output);
console.log("Perbaikan:");
console.log("- Upcoming Shows diperbarui");
console.log("- Birthday Freya diperbaiki");
console.log("- Ikon Login ditambahkan ke navbar");
console.log("- Ikon Login terhubung ke login.html");
console.log("====================================");
