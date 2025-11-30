# User Management System --- Frontend (Next.js 16 + Tailwind CSS 4 + Tanstack React Query)

Repository ini merupakan implementasi frontend sebagai bagian dari
**Technical Test Frontend Kartala 2025**. Aplikasi dibangun dengan
Next.js 16 menggunakan App Router, ditambahkan Tailwind CSS 4 sebagai
styling system, dan React Query (Tanstack) sebagai data layer utama. Arsitektur
menggunakan pendekatan feature-based untuk menjaga modularitas dan
skalabilitas.

## Fitur Utama

- Next.js 16 App Router
- Tailwind CSS 4 dengan design token border
- React Query (TanStack Query) untuk data fetching dan caching
- Arsitektur feature-based
- Dynamic routing `/users/[id]`
- Komponen UI reusable termasuk skeleton loader
- Axios sebagai HTTP client untuk melakukan request ke API
- Lucide React untuk icon

## Prasyarat

- Node.js 18 atau versi terbaru
- npm atau yarn

## Cara Menjalankan Proyek

<!-- NOTE: Karena URL bersifat publik (jsonplaceholder), saya memberitahu-kan lewat dokumentasi ini -->

1.  Install dependencies:

        npm install

2.  Buat file .env.local dan set:

        NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com

3.  Jalankan aplikasi

        npm run dev

4.  Akses aplikasi melalui:

        http://localhost:3000

## Struktur Fitur Pengguna

- `/`\
  Menampilkan daftar pengguna serta pencarian berdasarkan nama.

- `/users/[id]`\
  Menampilkan detail pengguna dan daftar posting terkait.

Data diambil dari API publik:

    https://jsonplaceholder.typicode.com

## Data Fetching

Aplikasi menggunakan Tanstack React Query. Setiap bagian fitur memiliki hook
seperti: - `useUsers` - `useUser` - `useUserPosts` - `useUserSearch`

Dokumentasi ini merupakan bagian dari pengerjaan **Technical Test Frontend Kartala 2025**.
