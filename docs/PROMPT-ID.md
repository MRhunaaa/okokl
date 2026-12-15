# Prompt siap tempel untuk AI pembuat episode

## Produksi cerita baru

> Buka https://github.com/MRhunaaa/okokl dan baca AGENTS.md, CLAUDE.md, docs/DIRECTING.md, clockwork/README.md dan tide/README.md. Kerjakan sendiri sampai ada video yang bisa diputar. Periksa dua galeri, enam lembar review, clockwork/grip.jpg dan clockwork/watch.jpg. Putar kedua film dengan suara. Jalankan python benchmark.py both setelah dependensi dipasang. Kalau hasilnya berbeda, telusuri penyebabnya sebelum menilai hasil gambar.
>
> Buat satu komedi fisik orisinal berbahasa Inggris berdurasi tepat 45 detik. Kata pertama yang terdengar harus “In this town...”. Tampilkan aksi absurd sejak frame 0. Pilih ide terbaik dari sepuluh kandidat secara internal. Buat satu aturan kota yang konyol tetapi dianggap normal. Biarkan tindakan memperburuk situasi. Beri jeda singkat saat penonton menyadari akibatnya. Akhiri dengan konsekuensi yang memberi arti baru pada adegan pembuka. Hindari penjelasan lelucon dan ajakan subscribe.
>
> Kerjakan di direktori baru. Buat lokasi, karakter, kostum, properti, suara, komposisi kamera dan lelucon baru. Jangan memakai ulang templat adegan, pemeran atau plot dari episode lama. Gunakan teknik pelukisan, hierarki gerak, perhitungan waktu dan pengujian dari repo ini. Buat seluruh visual lewat kode. Referensi hanya untuk mengukur dan membandingkan. Pisahkan tatapan, kelopak, alis, mulut, leher, tangan, kaki dan pakaian. Buat tekstur melekat pada benda, bayangan kontak, cahaya hangat, bagian teduh yang jelas dan latar berlapis.
>
> Untuk setiap properti, rekam titik kontak, ukuran dan urutan lapisan. Gambar telapak belakang, benda, lalu jari depan. Periksa jarak dari badan benda juga. Tangan bisa menembus benda sekalipun titik genggam tepat. Periksa sebelum, saat dan sesudah perpindahan benda, ayunan terjauh, perbesaran maksimum serta setiap pergantian kamera. Pasang tes untuk properti baru dan laporkan jumlah frame yang benar-benar diuji.
>
> Gunakan suara Inggris berbeda untuk setiap peran, efek sesuai bahan benda, musik orisinal yang memberi ruang pada dialog dan gerak mulut mengikuti suara. Gunakan subtitle maksimal lima kata per kelompok di area aman. Render dua MP4 vertikal 1080 × 1920, 60 fps, 2.700 frame dan AAC stereo. Satu memakai subtitle dan satu tanpa subtitle. Uji urutan render, kontak, durasi, frame, audio dan area teks. Putar seluruh hasil dengan suara dan tanpa suara. Perbaiki masalah yang terlihat atau terdengar dan render ulang. Serahkan kedua MP4, proyek yang bisa dibangun ulang, musik, SRT, lima judul, deskripsi, bukti pemeriksaan dan batas hasil. Jangan menimpa master yang tersimpan.

## Mengambil video asli

> Jalankan python studio.py restore clockwork dan python studio.py inspect clockwork dari root repo. Serahkan Easy.mp4 dan Easy-Clean.mp4 dari restored/ beserta SHA-256. Untuk episode ikan gunakan tide. Jelaskan bahwa berkas dipulihkan dari arsip.

## Menguji render ulang dari kode

> Baca docs/DIRECTING.md dan versi dependensi proyek. Jalankan python benchmark.py clockwork. Di salinan kerja bersih jalankan python clockwork/test_render.py, python clockwork/build.py all, python clockwork/checks.py, python clockwork/review.py, lalu python studio.py compare clockwork. Pakai WAV bawaan, seed dan kamera asli. Jangan gunakan MP4 lama sebagai bahan render. Bandingkan hash, gambar dan audio, lalu tulis perbedaan yang terukur. Untuk Saltwick ganti clockwork dengan tide. Untuk Idlewick 30 fps ikuti docs/PRODUCTION.md.
