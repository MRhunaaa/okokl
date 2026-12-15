# Pemeriksaan koleksi

## Episode 60 fps

Pada [revisi arsip](https://github.com/MRhunaaa/okokl/tree/5e28efee6564367a8bdbbce725fb42d9bf1b637d), seluruh 31 entri dipulihkan dan diperiksa ukuran serta SHA-256. FFprobe memeriksa 14 video termasuk referensi dan dua preview. Kedua master Easy juga diunduh kembali melalui download.py dan cocok dengan hash produksi.

Uji dari dua direktori sementara menjalankan ulang mix.py, captions.py, checks.py dan runner.cjs. Seluruh 21 sampel sesuai dengan [hash acuan](../tests/samples.json). Cakupannya 12 gambar, dua mix, dua data mulut, empat subtitle dan satu musik. Ini pengujian sampel. Uji render ulang seluruh video 60 fps perlu menjalankan build.py all dan studio.py compare sesuai [panduan](DIRECTING.md).

| Hasil produksi | Easy | Saltwick |
|---|---|---|
| Durasi, ukuran, jumlah frame per versi | 45 s, 1080 × 1920, 2700 | 45 s, 1080 × 1920, 2700 |
| Kelompok subtitle | 46 | 43 |
| Frame berteks yang terdeteksi | 2245 | 2237 |
| Selisih frame terhadap jadwal | 0 | 0 |
| Loudness terintegrasi | −14,6 LUFS | −14,5 LUFS |
| Pemeriksaan posisi | [Hasil](../clockwork/contacts.json) | [Hasil](../tide/contacts.json) |
| Pemeriksaan kedua master | [Laporan](../clockwork/review.json) | [Laporan](../tide/review.json) |

Lihat [SHA256SUMS](../SHA256SUMS) untuk nilai per berkas. Hasil pengukuran posisi terbatas pada titik yang diperiksa. Gerak bibir diturunkan dari sinyal suara.

## Riwayat uji A Higher Authority pada koleksi awal

Pengujian memakai salinan folder `sky/` dari versi [d32033e](https://github.com/MRhunaaa/okokl/tree/d32033ea8af9d6929b51408d1978af8573200c18/sky), tanpa cache render atau file MP4 sebelumnya. Perintah `python build.py all` memproses ulang audio dari rekaman WAV, menggambar 1.350 frame, menyusun sembilan segmen, lalu membuat versi bersubtitel. Pengujian menggunakan [lingkungan produksi](render-environment.txt) dengan dependensi yang sudah terpasang.

| Hasil render baru | SHA-256 untuk seluruh MP4 | Perbandingan dengan master |
|---|---|---|
| clean.mp4 | `7ec3b09db4c2ce34b791b7e6773216fe4430add2c8b96e41f5290ff4f97d340d` | Identik |
| captioned.mp4 | `d4ee2ce9287af3d39c138b24c93ec97053f241d742c560961d90a46763cb8c6b` | Identik |

Keduanya berdurasi 45 detik, 1080 × 1920 pada 30 fps, H.264 dengan AAC stereo. Jalankan [langkah produksi](PRODUCTION.md) dan `python studio.py compare sky` untuk menguji hasil di mesin lain. Perbedaan font, pustaka grafis atau encoder bisa mengubah hash.

Secara terpisah, 20 berkas dalam [manifest](../manifest.json) lolos pemeriksaan ukuran dan SHA-256. Delapan MP4 yang dipulihkan, termasuk klip referensi, lolos pemeriksaan struktur stream dengan FFprobe. Pengujian render ulang di atas khusus untuk dua MP4 Idlewick 45 detik. Untuk perbedaan visual antara Trench dan klip sumber, lihat [laporan perbandingan](../trench/Comparison-report.md).
