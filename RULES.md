# RULES: aturan wajib untuk semua video berikutnya

Dibaca **sebelum** menulis ide, kode atau render. Semua aturan ini lahir dari kesalahan nyata di [RETURN DAD](returns) yang ditemukan pemilik channel atau pemeriksaan. Aturannya: **jangan ulangi, dan jangan tunggu ditegur.** Kalau satu jenis kesalahan ketemu di satu shot, cari dan benerin di **semua** shot.

## 1. Setiap video harus baru total

Mesin gambar boleh dipakai lagi. Isinya tidak boleh.

| Wajib dibuat ulang | Boleh dipakai lagi |
|---|---|
| Semua karakter: wajah, rambut, badan, baju, warna, nama | Teknik melukis, rig dan matematika gerak |
| Semua lokasi, bangunan, perabot dan papan nama | Alat cahaya, tinta dan tekstur |
| Tema, konflik, aturan kota dan lelucon utama | Alat suara, caption, render dan pemeriksaan |
| Properti yang jadi lelucon | Daftar aturan ini |
| Sudut kamera, urutan shot dan ending | |
| Musik | |

1. Tulis brief dari [brief.example.json](brief.example.json), lalu jalankan `python novelty.py brief.json`. Hasilnya harus **PASS** sebelum membuat gambar apa pun.
2. Alat itu hanya membandingkan kata. Setelah PASS, taruh gambar karakter dan lokasi baru di sebelah gambar semua video lama. Kalau orang bisa mengira itu karakter atau tempat yang sama, ulangi.
3. Ganti warna baju atau rambut **bukan** karakter baru. Bentuk kepala, rambut, badan dan ciri khas harus beda sampai bayangannya saja sudah beda.
4. Setelah terbit, jalankan `python novelty.py brief.json --add` supaya video berikutnya juga dibandingkan dengan yang ini.
5. Jangan menyalin karakter, naskah, shot atau suara dari channel lain. Video referensi hanya untuk belajar tempo.

## 2. Kesalahan yang pernah terjadi

### Badan dan rig

| Kesalahan | Aturan sekarang |
|---|---|
| Jari seperti sosis terpisah, garis dobel di dalam tangan | Tangan satu bentuk tertutup. Di dalamnya hanya lipatan tipis. |
| Pinggang putus waktu membungkuk | Panggul tetap di atas kaki, punggung melengkung. Badan tidak diputar seperti papan. |
| Kaki duduk berbentuk kotak, ada garis potong di paha | Kaki tumbuh dari celana: kain, arah cahaya dan garis tepinya nyambung. Lutut bulat. |
| Lengan baju menembus rahang waktu tangan diangkat | Siku jatuh ke luar. Lengan baju satu bentuk bersih di depan kepala. |
| Siku kebalik dalam satu frame | Tangan tidak boleh lewat tepat di bahunya. Jalurnya memutar lewat luar badan. |
| Pergelangan keputar 180° | Dibatasi sekitar 60° dari arah lengan. |
| Pose lompat waktu berhenti jalan atau berhenti menari | Langkah terakhir menutup. Kaki, pinggul, tangan dan kepala masuk pelan ke pose berikutnya. |
| Orang berjenggot tanpa kumis terlihat seperti tengkorak | Jenggot selalu dengan kumis. |
| Garis sambungan di bahu dan lutut | Tidak ada garis sendi yang terlihat. |

### Ruang dan benda

| Kesalahan | Aturan sekarang |
|---|---|
| Orang melayang | Setiap orang berdiri atau duduk di atas benda yang terlihat, dengan bayangan sentuh. |
| Orang berdiri di dalam api, tangan di dalam api | Cek jarak badan **dan tangan** di setiap frame shot api, bukan cuma posisi berdirinya. |
| Sofa besar di atas satu panggangan kecil | Penyangga harus masuk akal: lebar, jumlah dan titik sentuhnya. |
| Pinggir meja menembus kaki, sudut sofa menembus api | Cek kedalaman benda pada ukuran asli, bukan di gambar kecil. |
| Asap muncul dari tempat kosong | Api, asap, cahaya dan suara mulai dari sumber yang terlihat dan tetap tersambung. |
| Asap dari bola, api dari paku yang disalin | Asap kolom bergulung yang dilukis. Api lidah dengan lapisan warna. Cahaya sorot bertepi lembut. |
| Orang hanya jadi pajangan | Setiap orang di frame melakukan sesuatu yang menjelaskan lelucon tanpa suara. |

### Makna gambar

| Kesalahan | Aturan sekarang |
|---|---|
| Muka gosong Max hampir rata abu-abu gelap, jadi bisa dikira blackface | Jelaga hanya **beberapa noda** di atas warna kulit asli. Jangan pernah mewarnai seluruh muka. Cek apa arti gambar kalau dilihat tanpa konteks, **sebelum** terbit. |

### Cara kerja

| Kesalahan | Aturan sekarang |
|---|---|
| Bilang render selesai padahal filenya tidak ada | Bilang selesai hanya setelah file ada dan jumlah frame-nya cocok. |
| Render penuh gagal tanpa pesan | Render per potongan 240 frame. Hitung tiap potongan dan ulangi yang gagal. |
| Render dimulai sebelum rig diperiksa, lalu harus diulang | Urutan tetap: `check`, `stills`, lihat semua gambar, baru render. |
| Mengirim gambar cek yang dikecilkan sehingga disangka videonya burik | Bukti ketajaman selalu potongan ukuran asli dari file jadi. |
| Versi lama dikirim sebelum pemeriksaan selesai | Kirim satu versi akhir yang sudah lolos. |
| Cacat kecil ditemukan lalu hanya dicatat | Benerin sebelum terbit. File di YouTube tidak bisa diganti. |

Masih ada di RETURN DAD yang sudah terbit: muka gosong Max (31–40 detik) dan lancip hitam kecil di bawah mata Ayah (34,4 detik). Jangan jadikan dua hal itu contoh.

## 3. Cek setiap shot

Lihat awal, tengah dan akhir setiap shot. Semua jawaban harus "ya".

1. **Penyangga:** jelas apa yang menahan setiap orang dan benda?
2. **Sumber:** api, asap, cahaya dan suara keluar dari benda yang terlihat?
3. **Jarak:** tidak ada benda yang menembus badan, tangan atau benda lain?
4. **Tugas:** leluconnya terbaca tanpa suara?
5. **Anatomi:** pinggang, lutut, siku, pergelangan dan jari nyambung?
6. **Bingkai:** kepala dan tangan tidak terpotong, papan terbaca, caption tidak menutup muka?
7. **Hidup:** ada napas, kedipan, perpindahan berat badan dan latar yang bergerak?
8. **Arti:** tidak ada gambar yang bisa dibaca sebagai hinaan terhadap suatu kelompok?
9. **Baru:** tidak mengingatkan pada video lama?

## 4. Ide, hook dan tempo

Ini patokan kerja, bukan jaminan views. Yang menentukan tetap data penonton.

- Buat sepuluh ide, pilih satu. Idenya harus bisa dijelaskan dalam satu kalimat dan terasa aneh.
- Frame pertama langsung menampilkan hal paling aneh dan bisa dipahami tanpa suara. Tidak ada intro atau logo.
- Buka satu pertanyaan di tiga detik pertama. Jawabannya baru di akhir.
- Setiap 2 detik ada perubahan: potongan, aksi, reaksi atau informasi baru. Panjang shot jangan seragam.
- Keadaan terus memburuk. Setiap lelucon punya reaksi dan akibat.
- Kalimat dan gambar terakhir nyambung ke awal.
- Cari bagian tengah yang lemah sebelum render. Di RETURN DAD dugaannya 11–18 detik.
- Caption maksimal beberapa kata, besar, di area aman.

## 5. Suara

- Musik asli selalu ada, pelan di bawah suara, dan berhenti sebelum lelucon utama.
- Efek suara lembut. Pernah dua kali dibilang terlalu keras.
- Target sekitar −14 LUFS, puncak di bawah −1 dBFS.
- AI tidak bisa mendengar hasilnya. Angka lolos **bukan** bukti enak didengar, jadi pemilik channel harus mendengar sebelum terbit.

## 6. Hasil teknis

- 1080 × 1920, 60 fps, H.264 dan AAC. Simpan master, kirim versi di bawah 30 MB untuk HP.
- Tidak ada frame beku, lompatan satu frame di luar potongan, atau sambungan render yang terlihat.
- Di laptop yang dipakai: render paling banyak 2 proses bersamaan. Satu film 42 detik butuh sekitar 12 menit.

## 7. Terbit

- Upload hanya setelah pemilik channel bilang "ya" untuk **video itu**. Izin video sebelumnya tidak berlaku.
- Pastikan channel aktif adalah In This Town sebelum memasukkan file.
- Tulis di deskripsi bahwa suaranya buatan AI. Pertanyaan "Penggunaan AI" di YouTube dijawab pemilik channel.
- Setelah sekitar 96 jam catat ditonton vs digeser, rata-rata ditonton dan detik orang pergi. Ubah **satu** hal di video berikutnya, lalu tulis hasilnya di sini.

## 8. Menambah aturan

Setiap teguran baru masuk ke bagian 2 pada hari yang sama: apa yang salah dan aturan barunya. Kalau bisa diukur, tambahkan juga ke alat pemeriksaan.
