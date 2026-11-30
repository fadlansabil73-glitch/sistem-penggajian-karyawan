const namaKaryawan = "Budi Santoso";
const gajiPokok = 5000000;
const tunjangan = 1000000;
const bonus = 500000;
const persenPotongan = 0.05; // 5%


const hitungGaji = (pokok, tunj, bns, persenPot) => {
    // Menghitung total pendapatan
    let totalPendapatan = pokok + tunj + bns;
    
    // Menghitung potongan gaji
    let potongan = totalPendapatan * persenPot;
    
    // Menghitung gaji bersih
    let gajiBersih = totalPendapatan - potongan;

    return `=== SLIP GAJI KARYAWAN ===
Nama Karyawan    : ${namaKaryawan}
Gaji Pokok       : Rp${pokok.toLocaleString('id-ID')}
Tunjangan        : Rp${tunj.toLocaleString('id-ID')}
Bonus            : Rp${bns.toLocaleString('id-ID')}

Total Pendapatan : Rp${totalPendapatan.toLocaleString('id-ID')}
Potongan (5%)    : Rp${potongan.toLocaleString('id-ID')}
Gaji Bersih      : Rp${gajiBersih.toLocaleString('id-ID')}`;
};

console.log(hitungGaji(gajiPokok, tunjangan, bonus, persenPotongan));