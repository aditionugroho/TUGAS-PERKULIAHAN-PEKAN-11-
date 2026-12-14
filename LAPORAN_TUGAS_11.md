# LAPORAN TUGAS 11 – JWT Auth & Keamanan Dasar Web

**Mata Kuliah:** Perancangan dan Pemrograman Web  
**Semester:** 5  
**Tema:** Aplikasi Web dengan Autentikasi JWT dan Keamanan Dasar  
**Aplikasi:** Task Management System (Sistem Manajemen Tugas)

---

## 1. Ide Aplikasi

Aplikasi **Task Management System** adalah sistem manajemen tugas pribadi dan tim di mana pengguna dapat membuat, melihat, memperbarui, dan menghapus tugas. Aplikasi ini menerapkan autentikasi berbasis **JSON Web Token (JWT)** serta kontrol akses berbasis peran (**Role-Based Access Control**).

### Fitur Utama
- **Registrasi dan Login** dengan hash password (bcrypt)
- **Autentikasi JWT** (access token berlaku 2 jam)
- **Role-based access control:** Admin dan User
- **Route terlindungi:** Middleware memverifikasi JWT pada setiap request ke API
- **CRUD Tugas:** Buat, baca, update, hapus tugas
- User hanya dapat mengelola tugas miliknya sendiri
- Admin dapat melihat dan mengelola seluruh tugas
- Logout (menghapus token dari local storage)

---

## 2. Teknologi yang Digunakan

| Komponen | Teknologi |
|----------|-----------|
| Backend | Node.js + Express |
| Autentikasi | jsonwebtoken (JWT) |
| Hashing Password | bcryptjs |
| Penyimpanan Data | File JSON (`data.json`) |
| Frontend | HTML, CSS, JavaScript (Vanilla) |
| HTTP Client | Fetch API |

---

## 3. Struktur Folder

```
web pekan11/
├── server.js             # Entry point Express
├── package.json          # Konfigurasi proyek & dependencies
├── db.js                 # Baca/tulis data JSON
├── middleware/
│   └── auth.js           # Verifikasi JWT + autorisasi role
├── routes/
│   ├── auth.js           # Register & Login
│   └── tasks.js          # CRUD tugas (terlindungi JWT)
└── public/
    ├── index.html        # Halaman utama
    ├── style.css         # Styling
    └── app.js            # Logika frontend (fetch API, token handling)
```

---

## 4. Alur Autentikasi (Login)

1. Pengguna mengisi username dan password pada form login.
2. Frontend mengirim `POST /api/auth/login` dengan body JSON.
3. Backend mencari username di database, lalu memverifikasi password dengan `bcrypt.compareSync`.
4. Jika valid, backend menghasilkan JWT dengan payload `{id, username, role}` dan masa berlaku 2 jam.
5. Token dikembalikan ke frontend dan disimpan di `localStorage`.
6. Setiap request ke route terlindungi (mis. `/api/tasks`) menyertakan header `Authorization: Bearer <token>`.
7. Middleware `authenticateToken` memverifikasi token sebelum melanjutkan ke handler route.

---

## 5. Endpoint API

| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| POST | `/api/auth/register` | Pendaftaran pengguna baru | Publik |
| POST | `/api/auth/login` | Login dan menghasilkan JWT | Publik |
| GET | `/api/tasks` | Lihat tugas (user: sendiri, admin: semua) | Terlindungi |
| POST | `/api/tasks` | Buat tugas baru | Terlindungi |
| GET | `/api/tasks/:id` | Lihat detail tugas | Terlindungi (pemilik atau admin) |
| PUT | `/api/tasks/:id` | Update tugas | Terlindungi (pemilik atau admin) |
| DELETE | `/api/tasks/:id` | Hapus tugas | Hanya Admin |
| GET | `/api/me` | Info user yang login | Terlindungi |

---

## 6. Keamanan yang Terimplementasi

1. **Password Hashing:** Password tidak disimpan dalam bentuk teks biasa, tetapi di-hash dengan bcrypt (salt rounds 10).
2. **JWT Token:** Token ditandatangani dengan secret key dan memiliki masa berlaku (2 jam).
3. **Protected Route:** Middleware memvalidasi token pada setiap endpoint yang memerlukan autentikasi. Tanpa token atau token tidak valid → response `401` atau `403`.
4. **Role-Based Access Control:** Admin memiliki akses penuh; user terbatas pada data miliknya sendiri.
5. **Token Storage:** Token disimpan di `localStorage` dan dihapus saat logout.

---

## 7. Cara Menjalankan Aplikasi

```bash
# Masuk ke folder proyek
cd "D:\KULIAH\semester 5\Perancangan dan pemograman web\web pekan11"

# Install dependencies
npm install

# Jalankan server
npm start
```

Buka browser di: `http://localhost:3000`

---

## 8. Screenshot

*(Tempelkan screenshot di bawah ini sesuai petunjuk dosen)*

### 8.1 Halaman Register
![Register](screenshot-register.png)

### 8.2 Halaman Login
![Login](screenshot-login.png)

### 8.3 Halaman Dashboard Tugas (User)
![Dashboard User](screenshot-dashboard-user.png)

### 8.4 Halaman Admin Panel
![Admin Panel](screenshot-admin.png)

### 8.5 Contoh Response Token (Browser Console / Network)
![Token](screenshot-token.png)

---

## 9. Link GitHub

**Repository GitHub:**  
`https://github.com/NAMA-USERNAME/nama-repo-tugas-11`

*(Ganti dengan link repository GitHub kamu yang sudah di-upload)*

---

## 10. Kesimpulan

Aplikasi Task Management System berhasil menerapkan autentikasi berbasis JWT dan keamanan dasar web, termasuk hashing password, verifikasi token pada route terlindungi, dan kontrol akses berbasis role. Aplikasi ini dapat dikembangkan lebih lanjut dengan fitur seperti refresh token, email verifikasi, dan database relasional (MySQL/PostgreSQL).

---

**Dibuat oleh:**  
Nama: ___________________________  
NIM: ____________________________  
Kelas: __________________________  
Tanggal: _________________________
