# Hasil uji reproduksi

Pengujian memakai salinan folder `sky/` dari versi [d32033e](https://github.com/MRhunaaa/okokl/tree/d32033ea8af9d6929b51408d1978af8573200c18/sky), tanpa cache render atau file MP4 sebelumnya. Perintah `python build.py all` memproses ulang audio dari rekaman WAV, menggambar 1.350 frame, menyusun sembilan segmen, lalu membuat versi bersubtitel. Pengujian menggunakan [lingkungan produksi](render-environment.txt) dengan dependensi yang sudah terpasang.

| Hasil render baru | SHA-256 untuk seluruh MP4 | Perbandingan dengan master |
|---|---|---|
| clean.mp4 | `7ec3b09db4c2ce34b791b7e6773216fe4430add2c8b96e41f5290ff4f97d340d` | Identik |
| captioned.mp4 | `d4ee2ce9287af3d39c138b24c93ec97053f241d742c560961d90a46763cb8c6b` | Identik |

Keduanya berdurasi 45 detik, 1080 × 1920 pada 30 fps, H.264 dengan AAC stereo. Jalankan [langkah produksi](PRODUCTION.md) dan `python studio.py compare sky` untuk menguji hasil di mesin lain. Perbedaan font, pustaka grafis atau encoder bisa mengubah hash.

Secara terpisah, 20 berkas dalam [manifest](../manifest.json) lolos pemeriksaan ukuran dan SHA-256. Delapan MP4 yang dipulihkan, termasuk klip referensi, lolos pemeriksaan struktur stream dengan FFprobe. Pengujian render ulang di atas khusus untuk dua MP4 Idlewick 45 detik. Untuk perbedaan visual antara Trench dan klip sumber, lihat [laporan perbandingan](../trench/Comparison-report.md).
