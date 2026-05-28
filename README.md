# Brew SYS — Frontend

Aplikasi manajemen kedai kopi **Brew SYS** berbasis web, dibangun dengan React, TypeScript, dan Tailwind CSS.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Charts**: Chart.js + react-chartjs-2
- **PDF Export**: jsPDF + jspdf-autotable
- **Icons**: Lucide React

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Buat file .env (lihat bagian Environment Variables)
# Lalu jalankan development server
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`

## Environment Variables

Buat file `.env` di root folder `fe/`:

```env
VITE_API_BE=https://tugas-pemograman-web-be.vercel.app
```

Untuk development lokal, ganti dengan:

```env
VITE_API_BE=http://localhost:3000
```

## Fitur

### Autentikasi

- Login dengan email dan password
- Token JWT disimpan di `localStorage`
- Auto-redirect ke `/login` jika belum login
- Auto-fetch data user saat token tersedia (`/auth/me`)

### Role-Based Access

| Halaman      | Admin | Owner | Barista | Kasir |
| ------------ | ----- | ----- | ------- | ----- |
| Dashboard    | ✅    | ✅    | ✅      | ✅    |
| Kasir        | ✅    | ✅    | ✅      | ✅    |
| Data Produk  | ✅    | ✅    | ✅      | ✅    |
| Bahan Baku   | ✅    | ✅    | ✅      | ✅    |
| Data Order   | ✅    | ✅    | ❌      | ❌    |
| Data Pegawai | ✅    | ✅    | ❌      | ❌    |
| Hak Akses    | ✅    | ✅    | ❌      | ❌    |

### Halaman

#### Dashboard

- Statistik ringkas: produk tersedia, bahan baku, pegawai, order bulan ini
- Kartu pendapatan bulan ini vs bulan lalu
- Line chart pendapatan 7 hari terakhir
- Bar chart produk terlaris
- Tabel 5 order terbaru

#### Kasir

- Daftar produk dari API (hanya yang `isAvailable: true`)
- Keranjang belanja dengan kontrol quantity
- Validasi stok real-time
- Checkout ke endpoint `POST /orders`
- Refresh stok otomatis setelah transaksi

#### Data Produk

- Tabel produk dengan foto thumbnail
- Tambah produk (dengan upload foto ke Cloudinary)
- Edit produk
- Hapus produk (dengan konfirmasi dialog)
- Toast notifikasi sukses/error

#### Data Bahan Baku

- Tabel bahan baku dengan indikator stok kritis (< 10)
- Tambah, edit, hapus bahan baku
- Konfirmasi dialog + toast notifikasi

#### Data Order

- Tabel semua order dengan expand detail item
- Hapus order
- Export laporan penjualan ke PDF (dengan summary dan tabel lengkap)
- Filter berdasarkan nama kasir atau status

#### Data Pegawai

- Tabel pegawai dengan foto avatar
- Tambah pegawai baru (dengan upload foto)
- Toast notifikasi sukses

## Struktur Folder

```
fe/src/
├── components/
│   ├── Layout.tsx          # Wrapper utama (Sidebar + Topbar + Outlet)
│   ├── Sidebar.tsx         # Navigasi dengan filter menu per role
│   ├── Topbar.tsx          # Header atas
│   ├── ConfirmDialog.tsx   # Modal konfirmasi hapus
│   ├── Toast.tsx           # Notifikasi sukses/error + useToast hook
│   ├── ProtectedRoute.tsx  # Guard: redirect ke /login jika belum auth
│   └── RoleRoute.tsx       # Guard: redirect ke / jika role tidak diizinkan
├── context/
│   └── AuthContext.tsx     # State auth global (employee, token, login, logout)
├── hooks/
│   └── useApi.ts           # HTTP helper dengan auto-inject Bearer token
├── pages/
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Kasir.tsx
│   ├── DataProduk.tsx
│   ├── DataBahanBaku.tsx
│   ├── DataOrder.tsx
│   ├── DataPegawai.tsx
│   ├── HakAkses.tsx
│   └── LandingPage.tsx
└── App.tsx                 # Router utama
```

## Komponen Reusable

### `useApi`

Hook untuk HTTP request yang otomatis menyertakan `Authorization: Bearer <token>`.

```ts
const api = useApi();
await api.get("/products");
await api.post("/products", formData);
await api.put("/products/:id", body);
await api.del("/products/:id");
```

### `useToast`

Hook untuk menampilkan toast notifikasi.

```tsx
const { showToast, ToastComponent } = useToast();
showToast("Berhasil disimpan"); // success (default)
showToast("Gagal menyimpan", "error"); // error
// Render di JSX:
return <div>...{ToastComponent}</div>;
```

### `ConfirmDialog`

Modal konfirmasi sebelum aksi hapus.

```tsx
<ConfirmDialog
  open={!!deleteTarget}
  message="Data ini akan dihapus permanen."
  onConfirm={handleDelete}
  onCancel={() => setDeleteTarget(null)}
  loading={deleting}
/>
```
