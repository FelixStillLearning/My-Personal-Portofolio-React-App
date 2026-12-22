# My Personal Portfolio (React App)

Website portofolio pribadi berbasis **React + Vite** dengan tampilan dark mode, animasi **Framer Motion**, efek latar interaktif desktop (`Starfield`, `Noise`, `CustomCursor`), dan showcase proyek dalam tata letak **BentoGrid**.

---

## Fitur Utama

- **Komponen Utama (`src/components/`)**:
  - `Navbar` — navigasi utama.
  - `Hero` — bagian perkenalan (lazy-loaded).
  - `BentoGrid` — grid showcase proyek (termasuk aset untuk GEOMORPH, Hurufin, MINER, SHIELD di `public/`).
  - `TechMarquee` — daftar teknologi berjalan.
  - `Starfield`, `Noise`, `CustomCursor`, `AnimatedGradient` — lapisan visual yang dioptimalkan khusus desktop (`useIsMobile`, `useGPUTier`).
- **Optimasi Performa**: Lazy loading komponen dengan `React.lazy` & `Suspense`, serta deteksi perangkat mobile/GPU tier.
- **Konfigurasi Deploy**: Siap deploy ke Vercel (`vercel.json`).

---

## Teknologi

- **React 18**, **Vite 6**, **Tailwind CSS 3**
- **Framer Motion 11**, **Radix UI** (`@radix-ui/themes` & primitives), **Lucide React**
- **Spline** (`@splinetool/react-spline`)
- **React Router DOM 6**

---

## Cara Menjalankan

### Prasyarat
- Node.js 18+ & npm

### Instalasi & Development
```bash
npm install
npm run dev
```

### Build Produksi
```bash
npm run build
npm run preview
```

> *Catatan*: File `.env.example` tersedia sebagai template bila ingin menghubungkan API/email/analytics opsional.
