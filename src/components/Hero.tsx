import { useState } from 'react';

// ============================================================
// 🎬 HERO SECTION — VIDEO / GAMBAR
// ============================================================
// Untuk menggunakan VIDEO ANIMASI:
//   1. Ubah USE_VIDEO menjadi true
//   2. Ganti nilai VIDEO_SRC dengan path video Anda
//      Contoh: '/videos/hero-bakery.mp4'
//
// Untuk menggunakan GAMBAR (default):
//   - Biarkan USE_VIDEO = false
// ============================================================

const USE_VIDEO = false; // ← Ubah ke `true` untuk menggunakan video
const VIDEO_SRC = '/videos/hero-bakery.mp4'; // ← Ganti dengan path video Anda

const HERO_IMAGE =
  'https://images.pexels.com/photos/30826792/pexels-photo-30826792.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600';

export default function Hero() {
  const [videoError, setVideoError] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ── Background Media ── */}
      {USE_VIDEO && !videoError ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover"
          src={VIDEO_SRC}
        />
      ) : (
        <img
          src={HERO_IMAGE}
          alt="La Farine Artisan Bakery"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* ── Overlay Gradient ── */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {/* ── Content ── */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        {/* Tag */}
        <div
          className="animate-fadeInUp opacity-0 mb-6"
          style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
        >
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 text-xs font-inter font-semibold tracking-[0.2em] uppercase text-amber-200">
            <span>✦</span> Artisan Bakery Sejak 2008 <span>✦</span>
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fadeInUp opacity-0 font-playfair font-bold leading-tight mb-6"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', animationDelay: '0.4s', animationFillMode: 'forwards' }}
        >
          Dibuat dengan{' '}
          <span className="italic text-amber-300">Cinta</span>,<br />
          Dipanggang dengan{' '}
          <span className="italic text-amber-300">Keahlian</span>
        </h1>

        {/* Subheading */}
        <p
          className="animate-fadeInUp opacity-0 font-inter font-light text-lg text-white/85 max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
        >
          Nikmati cita rasa roti artisan premium — dibuat segar setiap hari dari bahan-bahan pilihan terbaik untuk keluarga Anda.
        </p>

        {/* CTAs */}
        <div
          className="animate-fadeInUp opacity-0 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
        >
          <a href="#menu" onClick={(e) => { e.preventDefault(); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-primary">
            Lihat Menu Kami
          </a>
          <a href="#about" onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-outline">
            Tentang Kami
          </a>
        </div>

        {/* Stats */}
        <div
          className="animate-fadeInUp opacity-0 mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto"
          style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
        >
          {[
            { num: '15+', label: 'Tahun Berpengalaman' },
            { num: '80+', label: 'Varian Produk' },
            { num: '10K+', label: 'Pelanggan Bahagia' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-playfair font-bold text-2xl text-amber-300">{stat.num}</div>
              <div className="font-inter text-xs text-white/60 mt-1 leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-float">
        <span className="font-inter text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>

      {/* ── Decorative Wave ── */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 40 C360 80 1080 0 1440 40 L1440 80 L0 80 Z" fill="#fdf8f0" />
        </svg>
      </div>
    </section>
  );
}
