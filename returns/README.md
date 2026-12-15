# Return Dad • Kids Can Return Their Parents Here

Komedi animasi 42 detik, 1080 × 1920, 60 fps, 2.523 frame, dialog Inggris. Max, tujuh tahun, mengembalikan ayahnya ke toko karena ayahnya suka bernyanyi.

[Tonton di YouTube](https://youtube.com/shorts/sDx3Ye42CW4) · [Putar versi 720p](film/Return-Dad-preview.mp4) · Versi 1080p asli: `python film/restore.py` · [Judul dan deskripsi](upload.md) · [Aturan dari kesalahan produksi ini](../RULES.md)

![Detik 0 sampai 20](scenes-1.jpg)
![Detik 21 sampai 42](scenes-2.jpg)

## Isi folder

| Berkas | Fungsi |
|---|---|
| `shorts/return_dad/shots.ts` | Naskah gambar: 28 shot, pose, kamera, properti, efek |
| `shorts/return_dad/toon.ts` | Pelukis karakter: badan, tangan, kaki, wajah, baju, properti |
| `shorts/return_dad/sets.ts`, `ReturnDad.tsx` | Lokasi, cahaya, api, asap dan susunan adegan |
| `shorts/return_dad/check.ts`, `rig.ts` | Pemeriksaan bingkai, kekakuan, dan sendi di semua frame |
| `shorts/return_dad/score.py`, `post.py` | Musik asli dan mix; transisi, warna, caption |
| `episodes/return_dad`, `scripts` | Teks narasi, jadwal efek, pembuat suara dan efek |
| `kit` | Alat set three.js dari cartoon-shorts-kit, lihat [NOTICE.md](NOTICE.md) |

## Bangun ulang

Perlu Node 24 ke atas, Python 3.12, FFmpeg dengan libx264, dan font Arial Black (`post.py` memakai lokasi font Windows). Mesin pembuatnya memakai Windows 11.

```sh
cd returns
npm install
python -m pip install -r requirements.txt
python build.py check     # bingkai, kekakuan, sendi
python build.py stills    # gambar tiap shot, lihat semuanya
python build.py all       # periksa, render, finishing, inspeksi
```

Hasilnya `out/Return-Dad.mp4`. Di laptop pembuatnya render gambar makan sekitar 12 menit. Hasil di mesin lain bisa berbeda sedikit karena kartu grafis, font dan encoder.

`finish` memakai mix yang sudah terbit. `python build.py score` menghitung ulang musik dan menimpa mix itu. Hasilnya tidak sama persis dengan versi terbit (selisih sekitar −20 dB), jadi dengarkan lagi setelahnya.

Diuji di salinan bersih: instalasi, pemeriksaan dan tiga frame cocok dengan film. Render penuh dari salinan bersih belum diuji.

Suara memakai model Kokoro (Apache-2.0), efek dan musik dibuat lewat kode. Rekaman suara yang dipakai sudah ada di `public/return_dad`. `scripts/voice.mjs` hanya perlu untuk kalimat baru dan butuh paket tambahan `kokoro-js`.

## Untuk video berikutnya

Pakai tekniknya, bukan isinya. Max, Ayah, Deb, toko, rumah dan temanya sudah terpakai. Mulai dari [RULES.md](../RULES.md).
