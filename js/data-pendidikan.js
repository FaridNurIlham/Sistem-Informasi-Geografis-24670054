/* Data: jumlah KELURAHAN yang memiliki minimal satu fasilitas pada jenjang tsb (bukan jumlah sekolah). Sumber: Satu Data Kota Semarang / BPS Kota Semarang, 2025. */
var dataPendidikan = [
  {kecamatan:'Mijen', SD:14, SMP:12, SMA:6, SMK:3},
  {kecamatan:'Gunung Pati', SD:16, SMP:12, SMA:7, SMK:5},
  {kecamatan:'Banyumanik', SD:11, SMP:10, SMA:7, SMK:3},
  {kecamatan:'Gajah Mungkur', SD:7, SMP:3, SMA:2, SMK:4},
  {kecamatan:'Semarang Selatan', SD:10, SMP:7, SMA:5, SMK:5},
  {kecamatan:'Candisari', SD:7, SMP:5, SMA:2, SMK:3},
  {kecamatan:'Tembalang', SD:12, SMP:8, SMA:5, SMK:2},
  {kecamatan:'Pedurungan', SD:12, SMP:12, SMA:7, SMK:5},
  {kecamatan:'Genuk', SD:12, SMP:8, SMA:6, SMK:3},
  {kecamatan:'Gayamsari', SD:7, SMP:5, SMA:3, SMK:4},
  {kecamatan:'Semarang Timur', SD:10, SMP:6, SMA:1, SMK:5},
  {kecamatan:'Semarang Utara', SD:9, SMP:7, SMA:2, SMK:3},
  {kecamatan:'Semarang Tengah', SD:14, SMP:12, SMA:7, SMK:7},
  {kecamatan:'Semarang Barat', SD:16, SMP:12, SMA:8, SMK:5},
  {kecamatan:'Tugu', SD:7, SMP:4, SMA:3, SMK:1},
  {kecamatan:'Ngaliyan', SD:10, SMP:7, SMA:5, SMK:3}
];
/* Konfigurasi batas kelas: ubah angka di sini, kelas & warna dihitung ulang otomatis. [min, maks] */
var konfigKelas = {
  jenjang: ['SD','SMP','SMA','SMK','TOTAL'],
  batas: {
    SD:    {rendah:[7,9],   sedang:[10,12], tinggi:[13,16]},
    SMP:   {rendah:[1,5],   sedang:[6,8],   tinggi:[9,12]},
    SMA:   {rendah:[1,2],   sedang:[3,5],   tinggi:[6,8]},
    SMK:   {rendah:[1,2],   sedang:[3,4],   tinggi:[5,7]},
    TOTAL: {rendah:[15,24], sedang:[25,32], tinggi:[33,41]}
  },
  warna: {rendah:'#D7191C', sedang:'#FFFFBF', tinggi:'#1A9641'},
  nama: {rendah:'Rendah', sedang:'Sedang', tinggi:'Tinggi'},
  minHijauRelatifLengkap: 3
};
var catatanKeterbatasan = [
  'Satuan data adalah jumlah kelurahan yang memiliki fasilitas, bukan jumlah sekolah.',
  'Data tidak membedakan sekolah negeri dan swasta, serta tidak memuat jumlah siswa dan guru.',
  'Kecamatan dengan kelurahan lebih banyak cenderung bernilai lebih besar, sehingga hasil menggambarkan sebaran relatif, bukan kecukupan layanan.',
  'Batas kelas ditentukan peneliti berdasarkan sebaran data.',
  'Perguruan Tinggi tidak termasuk cakupan.'
];
