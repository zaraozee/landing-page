export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                </svg>
              </div>
              <span className="font-playfair text-xl font-bold tracking-wide">La Farine</span>
            </div>
            <p className="font-inter text-sm text-white/50 leading-relaxed max-w-xs">
              Artisan bakery dengan cita rasa premium. Dibuat dengan tangan, dipanggang dengan penuh kasih, disajikan dengan kebanggaan sejak 2008.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { name: 'IG', href: '#' },
                { name: 'FB', href: '#' },
                { name: 'TT', href: '#' },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center font-inter text-xs text-white/60 hover:border-gold hover:text-gold transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-playfair font-semibold text-base mb-5">Navigasi</h4>
            <ul className="space-y-3">
              {['Beranda', 'Menu', 'Tentang Kami', 'Galeri', 'Kontak'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="font-inter text-sm text-white/50 hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-playfair font-semibold text-base mb-5">Jam Buka</h4>
            <ul className="space-y-3 font-inter text-sm text-white/50">
              <li className="flex justify-between">
                <span>Senin – Jumat</span>
                <span className="text-white/70">06.00 – 20.00</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu</span>
                <span className="text-white/70">06.00 – 21.00</span>
              </li>
              <li className="flex justify-between">
                <span>Minggu</span>
                <span className="text-white/70">07.00 – 17.00</span>
              </li>
            </ul>
            <div className="mt-6 inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-inter text-xs text-green-400 font-medium">Sedang Buka</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-xs text-white/30">
            © {year} La Farine Artisan Bakery. Semua hak dilindungi.
          </p>
          <div className="flex gap-5">
            {['Kebijakan Privasi', 'Syarat & Ketentuan'].map((item) => (
              <a key={item} href="#" className="font-inter text-xs text-white/30 hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
