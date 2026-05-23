const testimonials = [
  {
    name: 'Sari Dewi',
    role: 'Pelanggan Setia',
    avatar: 'SD',
    rating: 5,
    text: '"Rotinya benar-benar luar biasa! Sourdough La Farine adalah yang terbaik yang pernah saya makan. Kulitnya renyah sempurna dan dalamnya lembut. Sudah jadi langganan rutin keluarga kami!"',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    name: 'Budi Santoso',
    role: 'Food Blogger',
    avatar: 'BS',
    rating: 5,
    text: '"Sebagai food blogger, saya telah mencoba ratusan bakery. La Farine selalu menempati posisi teratas. Croissant mereka benar-benar autentik — renyah, berlapis, dan harum mentega yang menggoda."',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    name: 'Maya Putri',
    role: 'Ibu Rumah Tangga',
    avatar: 'MP',
    rating: 5,
    text: '"Saya memesan kue ulang tahun untuk anak saya dan hasilnya jauh melampaui ekspektasi. Cantik, enak, dan anak-anak sangat bahagia! Pasti akan pesan lagi untuk acara berikutnya."',
    color: 'bg-emerald-100 text-emerald-700',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-warm-brown overflow-hidden relative">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-900/20 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-800/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-inter text-xs font-semibold tracking-[0.2em] uppercase text-amber-300 mb-3">Testimoni</p>
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-white mb-4">
            Kata Mereka tentang Kami
          </h2>
          <div className="flex items-center justify-center gap-2 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" />
              </svg>
            ))}
            <span className="font-inter text-amber-200 text-sm ml-2">4.9/5 dari 2.000+ ulasan</span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 hover:bg-white/15 transition-colors card-hover"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Quote mark */}
              <div className="text-amber-300/40 font-playfair text-6xl leading-none mb-4 -mt-2">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="#f6b73c" className="w-4 h-4">
                    <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" />
                  </svg>
                ))}
              </div>

              <p className="font-inter text-sm text-white/80 leading-relaxed mb-6">{t.text}</p>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center font-inter font-bold text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-inter font-semibold text-white text-sm">{t.name}</div>
                  <div className="font-inter text-white/50 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
