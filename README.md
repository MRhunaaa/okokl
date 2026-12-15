# Idlewick Animation Studio

An original comedy short, a 30-second earlier cut and the procedural illustration and animation projects behind them. All artwork is generated from code. **Start with [A Higher Authority](sky/README.md)** for the most detailed version. The opening line is “In this town...”.

![Three frames from Idlewick](sky/cover.jpg)

## Unduh video 45 detik

Simpan [download.py](https://raw.githubusercontent.com/MRhunaaa/okokl/main/download.py) ke komputer. Jalankan salah satu perintah ini di folder yang berisi skrip tersebut. Cukup gunakan Python 3.10+ dan koneksi internet. Hasil unduhan yang sudah diverifikasi akan muncul di folder `restored/`.

```sh
python download.py captioned
python download.py clean
python download.py both
```

Untuk semua 20 berkas produksi tanpa kloning Git, gunakan `python download.py all`. Untuk kode lengkap dan panduan model, [unduh ZIP repositori](https://github.com/MRhunaaa/okokl/archive/refs/heads/main.zip).

## Mulai di sini

**Uji render ulang berhasil.** Kedua MP4 45 detik identik hingga setiap byte dengan master di lingkungan produksi. [Lihat hasil dan SHA-256](docs/VERIFICATION.md).

- Untuk mengambil MP4 yang sama persis, jalankan `python studio.py restore` dari folder ini. Hasilnya ada di `restored/`. Skrip mengecek SHA-256 tanpa perlu menginstal library atau menghubungi layanan lain.
- Untuk menggambar ulang 1.350 frame memakai kode, baca [panduan produksi](docs/PRODUCTION.md). Cek hasil dengan `python studio.py compare sky`.
- Untuk meneruskan proyek dengan Opus, buka [instruksi model](CLAUDE.md) dan [prompt siap tempel](docs/PROMPT-ID.md). Gunakan master sebagai tolok ukur dan simpan hasil eksperimen secara terpisah.

## Project map

| Production | Source and instructions | Delivery |
|---|---|---|
| A Higher Authority | [sky](sky) · [shots](sky/direct.jpg) · [captions](sky/captions.srt) · [titles](sky/upload.md) | 45 s, 1,350 frames, clean and captioned, stereo, 1080 × 1920 |
| The Complaint | [short](short) · [captions](short/captions.srt) · [titles](short/upload.md) | 30 s, 900 frames, clean and captioned, stereo, 1080 × 1920 |
| Trench | [guide](trench/GUIDE.md) · [comparison](trench/Comparison-report.md) · [timeline](trench/timeline.json) | Silent 14.6 s, 438 frames, 720 × 1280 and 1080 × 1920 |
| Poppy Field | [guide](trench/README.md) · [painting](trench/PoppyField.png) · [source](trench/src) | Interactive offline study and two PNG sizes |

All videos run at 30 fps. The supplied [hook_720.mp4](references/hook_720.mp4) is for measurement and evaluation. The original still was only visible in chat. Poppy Field is a programmatic interpretation. The original comedy is a separate story, with no reference pixels in the renderer.

## Quick commands

```sh
python studio.py verify
python studio.py restore
python studio.py inspect
```

Python 3.10+ is sufficient for the first two commands. The stream inspection step uses FFprobe. For the full production pipeline install the [recorded dependencies](docs/PRODUCTION.md). Preserve the archives and manifest when making changes. Only a matching SHA-256 demonstrates byte identity. Independent renders can vary by font, renderer and codec. Cached frames, temporary build folders and speech model weights are omitted. All takes used by the mix are included.
