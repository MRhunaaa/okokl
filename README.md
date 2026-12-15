# Idlewick Animation Studio

Tujuh proyek kartun dan ilustrasi yang dibuat melalui kode. Return Dad berdurasi 42 detik. Let Her Down Easy dan Catch & Release memakai format vertikal 1080 × 1920, 60 fps, 45 detik dengan dialog Inggris. Setiap proyek memuat kode, materi produksi dan cara menjalankannya.

[**Prompt untuk AI**](docs/PROMPT-ID.md) · [**Panduan produksi**](docs/DIRECTING.md) · [**Cara menguji hasil**](docs/VERIFICATION.md) · [**Panduan model**](CLAUDE.md)

[**RULES: kesalahan yang tidak boleh diulang**](RULES.md) · [Pemeriksa ide baru](novelty.py) · [Daftar yang sudah terpakai](catalog.json)

## Return Dad

![Scenes from Return Dad](returns/scenes-1.jpg)

In this town, kids can return their parents. You just need the receipt.

[YouTube](https://youtube.com/shorts/sDx3Ye42CW4) · [MP4 720p](returns/film/Return-Dad-preview.mp4) · [Kode dan instruksi](returns) · [Judul dan deskripsi](returns/upload.md)

## Let Her Down Easy

![Five scenes from Let Her Down Easy](clockwork/Easy-scenes.jpg)

Ben hires a professional to break up with Emma. His only instruction is “Let her down easy.” He should have asked how long that takes.

[MP4 dengan subtitle](https://raw.githubusercontent.com/MRhunaaa/okokl/main/masters/Easy.mp4) · [MP4 tanpa subtitle](https://raw.githubusercontent.com/MRhunaaa/okokl/main/masters/Easy-Clean.mp4) · [Source ZIP](https://raw.githubusercontent.com/MRhunaaa/okokl/main/archives/Easy-source.zip) · [Musik](https://raw.githubusercontent.com/MRhunaaa/okokl/main/archives/On-the-Meter.m4a) · [SRT](clockwork/captions.srt) · [Sampul 4K](clockwork/cover-4K.png) · [Judul dan deskripsi](clockwork/upload.md)

Lihat [kode dan instruksi](clockwork), [detail pegangan jam](clockwork/grip.jpg) dan [delapan sudut kamera](clockwork/watch.jpg). Film mengandung satu umpatan. Versi tanpa subtitle tetap memakai audio yang sama.

## Catch & Release

![Four scenes from Saltwick](tide/Saltwick-scenes.jpg)

In Saltwick, the fish go fishing. Frank takes the bait.

[Preview dengan subtitle](https://raw.githubusercontent.com/MRhunaaa/okokl/main/masters/Saltwick-Preview.mp4) · [Preview tanpa subtitle](https://raw.githubusercontent.com/MRhunaaa/okokl/main/masters/Saltwick-Clean-Preview.mp4) · [Source ZIP](https://raw.githubusercontent.com/MRhunaaa/okokl/main/archives/Saltwick-source.zip) · [SRT](tide/captions.srt) · [Sampul 4K](tide/cover-4K.png) · [Judul dan deskripsi](tide/upload.md) · [Kode dan instruksi](tide)

## Unduh tanpa clone

Simpan [download.py](https://raw.githubusercontent.com/MRhunaaa/okokl/main/download.py). Gunakan Python 3.10+ dan pilih satu perintah. Skrip mengambil berkas dari revisi Git yang tetap, menyatukan potongan besar dan memeriksa SHA-256 sebelum menyimpan ke restored/.

| Perintah | Hasil |
|---|---|
| `python download.py clockwork` | Dua master Let Her Down Easy |
| `python download.py tide` | Dua master Catch & Release |
| `python download.py previews` | Dua versi ringan Saltwick 720p |
| `python download.py sources` | Dua ZIP proyek 60 fps |
| `python download.py extras` | Dua sampul 4K dan musik On the Meter |
| `python download.py both` | Dua master A Higher Authority 30 fps. Opsi captioned dan clean tetap tersedia. |
| `python download.py all` | Semua 31 berkas dalam [manifest](manifest.json) |

## Produksi sebelumnya

| Proyek | Bentuk | Bahan |
|---|---|---|
| [A Higher Authority](sky) | 45 detik, 30 fps | [Gambar](sky/direct.jpg) · [Judul](sky/upload.md) · [Tes render ulang](docs/VERIFICATION.md) |
| [The Complaint](short) | 30 detik, 30 fps | [SRT](short/captions.srt) · [Judul](short/upload.md) |
| [Trench](trench/GUIDE.md) | Studi gerak 14,6 detik tanpa suara | [Timeline](trench/timeline.json) · [Perbandingan](trench/Comparison-report.md) · [Klip untuk analisis](references/hook_720.mp4) |
| [Poppy Field](trench/README.md) | Ilustrasi interaktif | [Gambar](trench/PoppyField.png) · [Source](trench/src) |

## Jalankan di komputer sendiri

```sh
git clone --depth 1 https://github.com/MRhunaaa/okokl.git
cd okokl
python studio.py verify
python studio.py restore clockwork
python studio.py inspect clockwork
```

Ganti clockwork dengan tide, previews, sky, short atau trench. Hilangkan nama proyek untuk memulihkan seluruh koleksi. Pemeriksaan stream memakai FFprobe. Untuk menggambar ulang dari kode ikuti [panduan 60 fps](docs/DIRECTING.md) atau [panduan proyek awal](docs/PRODUCTION.md). Proses render memakai Canvas berlapis dan audio lokal. Semua take yang digunakan tersedia. Bobot model suara tidak disertakan. Hasil render baru bisa berbeda antarperangkat karena font, library grafis atau encoder.
