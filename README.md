# first-project

Backend API starter menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Struktur Project

```text
├── drizzle.config.ts     # Konfigurasi Drizzle Kit (MySQL)
├── .env.example          # Template environment variables
├── package.json
└── src/
    ├── index.ts          # Entry point server ElysiaJS
    ├── db/
    │   ├── index.ts      # Pool MySQL & instance Drizzle
    │   └── schema.ts     # Definisi tabel schema Drizzle
    └── routes/
        └── health.ts     # Endpoint health check (/health)
```

## Setup & Instalasi

1. **Instal dependency:**
   ```bash
   bun install
   ```

2. **Konfigurasi environment:**
   Salin `.env.example` menjadi `.env`, lalu sesuaikan nilai `DATABASE_URL` dan `PORT`:
   ```bash
   cp .env.example .env
   ```

3. **Siapkan database & migrasi Drizzle:**
   - Generate file migrasi dari schema:
     ```bash
     bun run db:generate
     ```
   - Jalankan migrasi ke MySQL:
     ```bash
     bun run db:migrate
     ```
   - Atau push schema langsung saat development:
     ```bash
     bun run db:push
     ```
   - Buka Drizzle Studio (opsional):
     ```bash
     bun run db:studio
     ```

## Menjalankan Server

- **Mode development (watch):**
  ```bash
  bun run dev
  ```
- **Mode production:**
  ```bash
  bun run start
  ```
- **Type check:**
  ```bash
  bun run typecheck
  ```

## Endpoint Tersedia

- `GET /` — Status dasar API
- `GET /health` — Verifikasi status server dan koneksi database MySQL
