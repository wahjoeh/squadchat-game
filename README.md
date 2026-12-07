# Squad Chat · Suggestions & Offers (SMA English Edition)

Game *life-sim* berbentuk **aplikasi chat di HP** (gaya game *texting* dan *social link* ala Persona) untuk materi
**Expressions of Suggestion & Offering** (Bahasa Inggris SMA): memberi saran, menawarkan barang/bantuan,
merespons saran, **menerima & menolak tawaran dengan sopan**, serta memilih bahasa **formal vs informal**
(ke guru, ke orang tua, ke sahabat).

Siswa berperan sebagai **murid pindahan baru** di kelas X-3. Seluruh game terjadi di layar HP: grup chat, DM,
indikator *typing…*, stiker, *voice note*, centang biru, notifikasi. Enam teman punya **meter pertemanan 💛**:
saran dan tawaran yang tepat menaikkannya, balasan kasar / salah pola / salah nada menurunkannya (dengan reaksi lucu),
dan meter yang tinggi membuka **friend story**.

HTML, CSS, dan JavaScript murni. Tidak perlu build atau library.

## Menjalankan

Klik dua kali **`Mainkan.bat`**. Server menyala dan browser terbuka di **http://localhost:8800**.

Atau lewat terminal, dari folder ini:

```powershell
python -m http.server 8800 --bind 127.0.0.1
```

Untuk deploy, unggah seluruh folder ke Vercel / Netlify / GitHub Pages.

## Mekanik di dalam chat

Setiap episode mencampur minimal 3 mekanik (tidak pernah lebih dari 3 soal sejenis berturut-turut).

| Mekanik | Materi | Skill | Di dalam game |
|---|---|---|---|
| 💬 **Reply pick** | Ungkapan saran/tawaran yang tepat | Reading, Tone | Pilih balasan terbaik (ungkapan + bentuk kata kerja + tingkat formalitas). Ada timer dengan tekanan "Dinda is waiting…" (mati di *Relaxed mode*). Teman membalas sesuai pilihanmu. |
| ↩️ **Respond to it** | Menerima / menolak tawaran & saran | Reading | Teman memberi saran atau tawaran + kartu 📌 *Situation* (mis. "kamu sudah kenyang"). Pilih respons yang sopan **dan** sesuai situasi. |
| 🧩 **Tile builder** | Pola: V1 / V-ing / to + V1 | Grammar | Susun pesan dari kepingan kata (*Why don’t you / ask / asking / to …*). Ada pengecoh; satu kali kesempatan memperbaiki. |
| ✨ **Vibe check** | Sopan vs kasar, benar vs salah, saran vs tawaran, formal vs santai | Grammar, Tone | Kartu ala Tinder: geser ← / → (atau tombol / panah keyboard) dengan combo dan timer. Setiap kartu salah dijelaskan. |
| 🎧 **Voice note** | Memahami masalah teman | Listening | Pesan suara (TTS) dari teman; jawab apa yang mereka butuhkan. Transkrip bisa dibuka (poin ½). Jika suara tidak didukung, transkrip otomatis tampil. |
| ⌨️ **Type it** | Menulis saran / tawaran sendiri | Writing | Siswa **mengetik pesannya sendiri**. *Grammar buddy* memeriksa dan memberi sorotan warna (lihat di bawah). Teman membalas sesuai hasilnya. |
| 🌪️ **Group chaos** | Membalas cepat di grup | Reading | Tiga teman mengirim pesan bersamaan; ketuk tiap pesan dan balas (gaya *reply/quote*) sebelum waktu habis. |

### Pemeriksa pesan (Type it)

Mendeteksi ungkapan (*Why don’t you, How about/What about, You should, You’d better, I suggest (that) you, I suggest + V-ing,
If I were you I would, Let’s, It might be a good idea to, Would you like (me to), Shall I, Can/May I, Let me, Do you want,
How about some…*), lalu mengecek:
jenis ungkapan sesuai tugas (saran vs tawaran) · **bentuk kata kerja setelahnya** (V1 / V-ing / *to* + V1; menangkap
*you’d better to*, *I suggest you to*, *How about go*, *Let’s to*, *Would you like me help*, *If I am you*, *Lets*) ·
huruf kapital & **tanda tanya** untuk kalimat tanya · **nada sesuai penerima** (ke guru: wajib sapaan *Ma’am/Sir*,
tanpa slang, tidak memakai *You’d better / You should / Why don’t you*; ke orang tua/kakak kelas: tanpa slang dan tidak
menyuruh; ke teman: tidak kasar) · sesuai topik · panjang pesan. Sorotan: ungkapan (ungu), kata kerja benar (hijau),
masalah (merah), sapaan (lila), kata topik (garis kuning).

## Episode

| Bab | Episode | Fokus |
|---|---|---|
| 🎒 **1 · New Kid** | 🏫 MPLS Day One · 🍜 Canteen Chaos · 🎪 Ekskul Hunt | Menerima tawaran, menawarkan bantuan ke kakak kelas · *How about + V-ing, Why don’t you + V1, Let’s* · merespons saran · **DM formal ke wali kelas** |
| 🌀 **2 · Squad Problems** | 🧬 Group Project Drama · 📚 Exam Panic · 🎨 Raka’s Little Shop · 🤒 Get Well Soon, Fajar | Grup kacau (3 teman sekaligus), *I suggest, If I were you* · *You’d better, It might be a good idea to* · saran vs tawaran untuk bisnis kecil · teman sakit + pesan formal ke guru |
| 🎆 **3 · Big Week** | 🎆 Pensi Countdown · 🌺 Goodbye, Ayu · 🏠 Family Group: Nenek’s Birthday | Krisis pensi (*Shall we*) · pesta perpisahan, menolak tawaran dengan baik · **grup WhatsApp keluarga**: sopan ke Mama/Papa/Tante, santai ke adik |

Episode berikutnya terbuka setelah mendapat minimal ⭐ (skor ≥ 50%). Guru bisa mencentang
**Teacher mode: unlock all episodes** di aplikasi Chats atau Settings.

> Semua tokoh, sekolah, toko, dan merek di dalam game ini **fiktif**, dibuat untuk latihan.

## Fitur lain

Layar kunci + profil (nama & avatar) · layar Home dengan aplikasi (Chats, Squad, Hotline, Handbook, Words, Badges,
Settings, Profile) · **6 teman** dengan meter pertemanan dan **12 friend story** (terbuka di 💛 40 dan 75) ·
arcade **📞 Advice Hotline** (endless: pilih balasan benar, nilai balasan "intern", kartu vibe check; 3 nyawa,
timer makin cepat) · laporan akhir episode (bintang, XP, skor per skill, perubahan meter pertemanan, daftar kesalahan
dengan penjelasan bahasa Indonesia) · tombol **ID** (terjemahan Indonesia) · kata bergaris titik yang bisa diketuk
(definisi + arti + contoh + audio) dan **Word Bank** · **Handbook** berbahasa Indonesia (pengertian & fungsi sosial,
ungkapan saran, merespons saran, ungkapan tawaran, menerima & menolak, formal vs informal, kesalahan umum, contoh chat
berlabel) · combo 🔥, getar layar, confetti · 9 level · 13 lencana · musik lo-fi & efek suara prosedural ·
*Relaxed mode* (tanpa timer) · progres tersimpan di `localStorage`.

## Menambah episode

Salin `js/chapters/ep01-mpls.js`, ubah `id` (nama file harus diawali id), isi `script`, tambahkan `<script>` di
`index.html`, lalu jalankan validator (skema lengkap ada di bagian atas file validator):

```powershell
node tools/check-chapters.js
```

Validator juga memastikan setiap kalimat model di tugas *Type it* lolos pemeriksa pesan.
Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html`.
