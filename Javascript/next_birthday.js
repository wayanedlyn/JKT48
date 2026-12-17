// ==========================================
// NEXT BIRTHDAY JKT48 - OTOMATIS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Nama bulan Indonesia
    const bulanIndonesia = {
        Januari: 0,
        Februari: 1,
        Maret: 2,
        April: 3,
        Mei: 4,
        Juni: 5,
        Juli: 6,
        Agustus: 7,
        September: 8,
        Oktober: 9,
        November: 10,
        Desember: 11
    };


    // ==========================================
    // AMBIL SEMUA CARD MEMBER
    // ==========================================

    const memberCards = document.querySelectorAll(".member");


    // ==========================================
    // PROSES SETIAP MEMBER
    // ==========================================

    memberCards.forEach(function (member) {

        // Cari paragraf yang berisi "Tanggal Lahir"
        const semuaParagraf = member.querySelectorAll("p");

        let tanggalLahirText = null;

        semuaParagraf.forEach(function (p) {

            if (p.textContent.includes("Tanggal Lahir")) {
                tanggalLahirText = p.textContent;
            }

        });


        // Kalau tidak ditemukan tanggal lahir
        if (!tanggalLahirText) {
            return;
        }


        // ==========================================
        // AMBIL DATA TANGGAL
        // ==========================================

        /*
            Contoh:

            Tanggal Lahir: 9 Januari 2006

            menjadi:

            hari = 9
            bulan = Januari
            tahun = 2006
        */

        const polaTanggal =
            /Tanggal Lahir:\s*(\d{1,2})\s+([A-Za-z]+)(?:\s+(\d{4}))?/;

        const hasil =
            tanggalLahirText.match(polaTanggal);


        if (!hasil) {
            return;
        }


        const hari =
            parseInt(hasil[1]);

        const namaBulan =
            hasil[2];

        const tahun =
            hasil[3] ? parseInt(hasil[3]) : null;


        const bulan =
            bulanIndonesia[namaBulan];


        // Kalau bulan tidak dikenali
        if (bulan === undefined) {
            return;
        }


        // ==========================================
        // TANGGAL SEKARANG
        // ==========================================

        const sekarang = new Date();

        const hariIni =
            new Date(
                sekarang.getFullYear(),
                sekarang.getMonth(),
                sekarang.getDate()
            );


        // ==========================================
        // BUAT TANGGAL ULANG TAHUN
        // ==========================================

        let ulangTahun =
            new Date(
                sekarang.getFullYear(),
                bulan,
                hari
            );


        // Jika ulang tahun tahun ini sudah lewat
        if (ulangTahun < hariIni) {

            ulangTahun =
                new Date(
                    sekarang.getFullYear() + 1,
                    bulan,
                    hari
                );
        }


        // ==========================================
        // HITUNG SELISIH HARI
        // ==========================================

        const selisih =
            ulangTahun.getTime() -
            hariIni.getTime();

        const jumlahHari =
            Math.round(
                selisih / (1000 * 60 * 60 * 24)
            );


        // ==========================================
        // BUAT ELEMENT UMUR
        // ==========================================

        let umurElement =
            member.querySelector(".umur");

        if (!umurElement) {

            umurElement =
                document.createElement("p");

            umurElement.classList.add("umur");

            // Masukkan setelah tanggal lahir
            const tanggalElement =
                Array.from(
                    semuaParagraf
                ).find(p =>
                    p.textContent.includes("Tanggal Lahir")
                );

            if (tanggalElement) {

                tanggalElement.after(
                    umurElement
                );
            }
        }


        // ==========================================
        // HITUNG UMUR
        // ==========================================

        if (tahun !== null) {

            let umur =
                sekarang.getFullYear() - tahun;


            // Kalau ulang tahun tahun ini belum tiba
            const ulangTahunTahunIni =
                new Date(
                    sekarang.getFullYear(),
                    bulan,
                    hari
                );

            if (ulangTahunTahunIni > hariIni) {
                umur--;
            }


            umurElement.textContent =
                `Umur: ${umur} tahun`;

        } else {

            // Untuk tanggal yang belum memiliki tahun
            umurElement.textContent =
                "Umur: Tahun lahir belum tersedia";
        }


        // ==========================================
        // BUAT ELEMENT COUNTDOWN
        // ==========================================

        let birthdayElement =
            member.querySelector(".birthday-countdown");


        if (!birthdayElement) {

            birthdayElement =
                document.createElement("p");

            birthdayElement.classList.add(
                "birthday-countdown"
            );

            umurElement.after(
                birthdayElement
            );
        }


        // ==========================================
        // TAMPILKAN COUNTDOWN
        // ==========================================

        if (jumlahHari === 0) {

            birthdayElement.textContent =
                "🎂 Hari ini ulang tahun!";

            birthdayElement.className =
                "birthday-countdown today";

        }

        else if (jumlahHari === 1) {

            birthdayElement.textContent =
                "🎉 Besok ulang tahun!";

            birthdayElement.className =
                "birthday-countdown tomorrow";

        }

        else {

            birthdayElement.textContent =
                `🎈 ${jumlahHari} hari lagi`;

            birthdayElement.className =
                "birthday-countdown";
        }

    });

});