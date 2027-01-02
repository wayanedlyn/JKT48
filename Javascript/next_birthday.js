
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // TANGGAL SEKARANG
    // =====================================

    const hariIni = new Date();

    const tanggalSekarang = new Date(
        hariIni.getFullYear(),
        hariIni.getMonth(),
        hariIni.getDate()
    );

    // =====================================
    // DATA ULANG TAHUN MEMBER JKT48
    // Bulan: Januari = 0, Desember = 11
    // =====================================

    const daftarMember = [

        // JANUARI
        { id: "marsha", tanggal: 9, bulan: 0, tahun: 2006 },
        { id: "greesel", tanggal: 10, bulan: 0, tahun: 2006 },
        { id: "ribka", tanggal: 13, bulan: 0, tahun: 2009 },
        { id: "feni", tanggal: 16, bulan: 0, tahun: 1999 },
        { id: "levi", tanggal: 24, bulan: 0, tahun: 2009 },

        // FEBRUARI
        { id: "carissa", tanggal: 2, bulan: 1, tahun: 2012 },
        { id: "fiony", tanggal: 4, bulan: 1, tahun: 2002 },
        { id: "freya", tanggal: 13, bulan: 1, tahun: 2006 },
        { id: "trisha", tanggal: 16, bulan: 1, tahun: 2011 },
        { id: "intan", tanggal: 24, bulan: 1, tahun: 2006 },
        { id: "olla", tanggal: 26, bulan: 1, tahun: 2005 },

        // MARET
        { id: "bella", tanggal: 2, bulan: 2, tahun: 2011 },
        { id: "kimmy", tanggal: 7, bulan: 2, tahun: 2010 },
        { id: "putry", tanggal: 12, bulan: 2, tahun: 2011 },
        { id: "indah", tanggal: 20, bulan: 2, tahun: 2001 },

        // APRIL
        { id: "rilly", tanggal: 1, bulan: 3, tahun: 2010 },
        { id: "elin", tanggal: 9, bulan: 3, tahun: 2007 },
        { id: "michie", tanggal: 22, bulan: 3, tahun: 2009 },

        // MEI
        { id: "cathy", tanggal: 28, bulan: 4, tahun: 2009 },

        // JUNI
        { id: "eli", tanggal: 15, bulan: 5, tahun: 2000 },
        { id: "nayla", tanggal: 18, bulan: 5, tahun: 2007 },
        { id: "gendis", tanggal: 23, bulan: 5, tahun: 2010 },
        { id: "gita", tanggal: 30, bulan: 5, tahun: 2001 },

        // JULI
        { id: "giaa", tanggal: 1, bulan: 6, tahun: 2008 },
        { id: "ekin", tanggal: 9, bulan: 6, tahun: 2009 },
        { id: "muthe", tanggal: 12, bulan: 6, tahun: 2004 },
        { id: "auwia", tanggal: 14, bulan: 6, tahun: 2007 },
        { id: "oniel", tanggal: 26, bulan: 6, tahun: 2002 },
        { id: "kathrina", tanggal: 26, bulan: 6, tahun: 2006 },
        { id: "fritzy", tanggal: 28, bulan: 6, tahun: 2008 },

        // AGUSTUS
        { id: "aralie", tanggal: 6, bulan: 7, tahun: 2008 },
        { id: "virgi", tanggal: 6, bulan: 7, tahun: 2010 },
        { id: "ella", tanggal: 7, bulan: 7, tahun: 2006 },
        { id: "maira", tanggal: 13, bulan: 7, tahun: 2011 },
        { id: "fahira", tanggal: 13, bulan: 7, tahun: 2012 },
        { id: "erine", tanggal: 21, bulan: 7, tahun: 2007 },
        { id: "alya", tanggal: 26, bulan: 7, tahun: 2006 },
        { id: "heidi", tanggal: 27, bulan: 7, tahun: 2008 },
        { id: "gracia", tanggal: 30, bulan: 7, tahun: 1999 },
        { id: "rara", tanggal: 30, bulan: 7, tahun: 2010 },

        // SEPTEMBER
        { id: "delynn", tanggal: 1, bulan: 8, tahun: 2007 },
        { id: "nala", tanggal: 1, bulan: 8, tahun: 2008 },
        { id: "lyn", tanggal: 13, bulan: 8, tahun: null },
        { id: "lana", tanggal: 14, bulan: 8, tahun: null },
        { id: "jessi", tanggal: 23, bulan: 8, tahun: 2005 },

        // OKTOBER
        { id: "nachia", tanggal: 16, bulan: 9, tahun: 2009 },
        { id: "anin", tanggal: 18, bulan: 9, tahun: 2005 },

        // NOVEMBER
        { id: "oline", tanggal: 3, bulan: 10, tahun: null },
        { id: "jemima", tanggal: 9, bulan: 10, tahun: null },
        { id: "raisha", tanggal: 11, bulan: 10, tahun: null },
        { id: "cynthia", tanggal: 22, bulan: 10, tahun: null },

        // DESEMBER
        { id: "sona", tanggal: 1, bulan: 11, tahun: 2011 },
        { id: "maxine", tanggal: 2, bulan: 11, tahun: 2011 },
        { id: "christy", tanggal: 5, bulan: 11, tahun: 2005 },
        { id: "mikaela", tanggal: 15, bulan: 11, tahun: 2007 },
        { id: "dena", tanggal: 16, bulan: 11, tahun: 2005 },
        { id: "desy", tanggal: 16, bulan: 11, tahun: 2005 }

    ];

    // =====================================
    // NAMA BULAN
    // =====================================

    const namaBulan = [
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

    // =====================================
    // FORMAT TANGGAL
    // =====================================

    function formatTanggal(tanggal, bulan, tahun) {
        return `${tanggal} ${namaBulan[bulan]} ${tahun}`;
    }

    // =====================================
    // HITUNG UMUR MEMBER
    // =====================================

    function hitungUmur(tanggal, bulan, tahunLahir) {

        let umur = tanggalSekarang.getFullYear() - tahunLahir;

        const ulangTahunTahunIni = new Date(
            tanggalSekarang.getFullYear(),
            bulan,
            tanggal
        );

        if (tanggalSekarang < ulangTahunTahunIni) {
            umur--;
        }

        return umur;
    }

    // =====================================
    // HITUNG ULANG TAHUN BERIKUTNYA
    // =====================================

    function hitungUlangTahun(tanggal, bulan) {

        let tahun = tanggalSekarang.getFullYear();

        let ulangTahun = new Date(
            tahun,
            bulan,
            tanggal
        );

        if (ulangTahun < tanggalSekarang) {

            tahun++;

            ulangTahun = new Date(
                tahun,
                bulan,
                tanggal
            );

        }

        return {
            tanggal: ulangTahun,
            tahun: tahun
        };
    }

    // =====================================
    // HITUNG SELISIH HARI
    // =====================================

    function hitungSelisihHari(tanggalTujuan) {

        const selisih =
            tanggalTujuan.getTime() - tanggalSekarang.getTime();

        return Math.round(
            selisih / (1000 * 60 * 60 * 24)
        );

    }

    // =====================================
    // TAMPILKAN DATA KE HTML
    // =====================================

    daftarMember.forEach(function (member) {

        const elemenUmur = document.getElementById(
            `umur-${member.id}`
        );

        const elemenBirthday = document.getElementById(
            `birthday-${member.id}`
        );

        // ---------------------------------
        // MENAMPILKAN UMUR
        // ---------------------------------

        if (elemenUmur && member.tahun !== null) {

            const umur = hitungUmur(
                member.tanggal,
                member.bulan,
                member.tahun
            );

            elemenUmur.textContent = `Umur: ${umur} tahun`;

        }

        // ---------------------------------
        // MENAMPILKAN HITUNG MUNDUR
        // ---------------------------------

        if (elemenBirthday) {

            const ulangTahun = hitungUlangTahun(
                member.tanggal,
                member.bulan
            );

            const sisaHari = hitungSelisihHari(
                ulangTahun.tanggal
            );

            if (sisaHari === 0) {

                elemenBirthday.textContent =
                    "🎂 Selamat ulang tahun hari ini!";

            } else {

                elemenBirthday.textContent =
                    `🎉 ${sisaHari} hari lagi menuju ulang tahun (${formatTanggal(
                        member.tanggal,
                        member.bulan,
                        ulangTahun.tahun
                    )})`;

            }

        }

    });

});
