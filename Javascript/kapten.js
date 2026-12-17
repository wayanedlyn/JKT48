// ==========================================
// FUNGSI HITUNG MASA JABATAN
// ==========================================

function hitungMasaJabatan(tanggalMulai, tanggalSelesai = null) {

    const mulai = new Date(tanggalMulai + "T00:00:00");

    // Kalau tanggal selesai kosong,
    // otomatis menggunakan tanggal hari ini
    const selesai = tanggalSelesai
        ? new Date(tanggalSelesai + "T00:00:00")
        : new Date();

    let tahun = selesai.getFullYear() - mulai.getFullYear();
    let bulan = selesai.getMonth() - mulai.getMonth();
    let hari = selesai.getDate() - mulai.getDate();

    // Jika hari kurang dari 0
    if (hari < 0) {

        bulan--;

        const jumlahHariBulanSebelumnya =
            new Date(
                selesai.getFullYear(),
                selesai.getMonth(),
                0
            ).getDate();

        hari += jumlahHariBulanSebelumnya;
    }

    // Jika bulan kurang dari 0
    if (bulan < 0) {

        tahun--;
        bulan += 12;
    }

    let hasil = "";

    if (tahun > 0) {
        hasil += tahun + " Tahun ";
    }

    if (bulan > 0) {
        hasil += bulan + " Bulan ";
    }

    if (hari > 0) {
        hasil += hari + " Hari";
    }

    // Jika kurang dari satu hari
    if (hasil === "") {
        hasil = "Kurang dari 1 Hari";
    }

    return hasil.trim();
}


// ==========================================
// HITUNG SEMUA KAPTEN
// ==========================================

document.querySelectorAll(".captain-card").forEach(card => {

    const tanggalMulai = card.dataset.start;
    const tanggalSelesai = card.dataset.end;

    const duration = card.querySelector(".duration");

    if (!duration) {
        return;
    }

    const hasil = hitungMasaJabatan(
        tanggalMulai,
        tanggalSelesai || null
    );

    if (!tanggalSelesai) {

        duration.innerHTML =
            "Durasi Kepemimpinan: " +
            hasil +
            " <strong>(Sedang Berjalan)</strong>";

    } else {

        duration.textContent =
            "Durasi Kepemimpinan: " + hasil;
    }

});


// ==========================================
// HITUNG SEMUA WAKIL KAPTEN
// ==========================================

document.querySelectorAll(".vice-captain-card").forEach(card => {

    const tanggalMulai = card.dataset.start;
    const tanggalSelesai = card.dataset.end;

    const duration = card.querySelector(".duration");

    if (!duration) {
        return;
    }

    const hasil = hitungMasaJabatan(
        tanggalMulai,
        tanggalSelesai
    );

    duration.textContent =
        "Durasi Kepemimpinan: " + hasil;

});