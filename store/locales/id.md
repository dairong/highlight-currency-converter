# id

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Sorot harga apa pun, klik kanan, dan lihat konversinya di kartu kecil. Atur mata uang default sekali, ubah kapan saja.

## Description

Memesan hotel berharga dolar Kanada, tiket kereta dalam euro, atau penerbangan dalam yen? Sorot harganya, klik kanan, dan lihat dalam mata uang Anda di kartu kecil tepat di samping pilihan Anda.

Tanpa memuat ulang halaman. Tanpa mengganti setelan mata uang situs dan kehilangan tempat dalam alur pemesanan. Tanpa membuka tab konverter dan mengetik angka lagi.

Cara kerjanya:

- Sorot harga apa pun dan klik kanan. Item menu pertama mengonversi ke mata uang tujuan default Anda dalam satu klik, sambil mendeteksi mata uang harga jika disebutkan.
- Submenu menawarkan mata uang lain di kedua arah, dan kartunya sendiri memiliki dropdown untuk daftar lengkap, jadi mengganti mata uang tidak pernah perlu klik kanan kedua.
- Atur mata uang konversi dari dan ke default Anda sekali, di popup toolbar atau dari kartu. Keduanya menggerakkan menu dan pintasan keyboard Ctrl+Shift+Y (dapat diubah di Setelan).
- Jika harga menyebut mata uangnya, seperti C$450 atau €525, mata uang itu dipakai otomatis. $450 saja memakai default Anda, karena di situs Kanada itu berarti dolar Kanada.
- Menyorot angkanya saja juga bisa: penanda mata uang yang menempel pada pilihan, spasi di antaranya pun boleh, akan terdeteksi dan sorotan meluas untuk menyertakannya.
- Sorot seluruh blok harga, seperti "$120 per malam, $840 total", dan setiap angka dikonversi.
- Salin hasilnya, atau tukar pasangannya, tanpa meninggalkan halaman.

Kurs adalah kurs referensi harian dari bank sentral melalui Frankfurter (frankfurter.dev), ditampilkan dengan tanggalnya di setiap kartu. Kurs ini ideal untuk membandingkan harga saat memesan. Kurs penerbit kartu Anda akan sedikit berbeda.

Privasi diutamakan: jumlah yang Anda sorot dikonversi di komputer Anda sendiri dan tidak pernah dikirim ke mana pun. Tidak ada akun, tidak ada analitik, dan tidak ada pengumpulan data. Ekstensi tidak meminta akses tetap ke situs web; ia hanya dapat menggambar kartunya di halaman saat Anda memanggilnya di sana.

- Popup bilah alat juga mengonversi jumlah yang Anda ketik, dan mengisinya dari pilihan Anda saat ini jika ada. Setelan menunjukkan pintasan yang ditetapkan Chrome, dan Ubah pintasan memungkinkan Anda mengedit atau menghapusnya.

- Mendukung 30 mata uang dan membaca format angka Amerika Utara dan Eropa. Antarmuka tersedia dalam 54 lokal, termasuk Arab, Persia, dan Ibrani kanan-ke-kiri, dan mengikuti mode terang atau gelap. Berfungsi di iframe; di halaman tempat ekstensi tidak dapat menggambar, konversi terbuka di jendela popup kecil.

- Kurs disimpan dalam cache selama 20 jam. Jika penyegaran gagal, tabel terakhir yang disimpan digunakan dan kartu menyatakan sudah usang. Server kurs kustom opsional dapat diatur di Setelan, dengan Frankfurter sebagai cadangan. Salin diagnostik di popup membantu laporan bug dan tidak berisi teks pilihan atau jumlah.

Gratis dan sumber terbuka di bawah lisensi MIT. Kode sumber lengkap ada di GitHub di https://github.com/dairong/highlight-currency-converter, tempat Anda dapat membaca persis apa yang dilakukan ekstensi, melaporkan masalah, atau menyarankan perbaikan.

Catatan tentang peringatan pemasangan Chrome: jika Anda menggunakan perlindungan yang ditingkatkan, Chrome mungkin mengatakan ekstensi ini tidak dipercaya oleh Enhanced Safe Browsing. Itu adalah pemberitahuan standar Google untuk developer Chrome Web Store baru, dan Google mengatakan kepercayaan umumnya memerlukan beberapa bulan untuk terbentuk. Ini bukan temuan malware atau kebijakan.
