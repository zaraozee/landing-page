export default function About() {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-56 shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/29226708/pexels-photo-29226708.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400"
                    alt="Baker kneading dough"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-40 shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/30350350/pexels-photo-30350350.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400"
                    alt="Fresh baked bread"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-40 shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/5964530/pexels-photo-5964530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400"
                    alt="Pastry chef"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-56 shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/35638099/pexels-photo-35638099.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400"
                    alt="Bread on shelf"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gold text-white rounded-2xl px-8 py-5 shadow-2xl shadow-amber-300/40 text-center">
              <div className="font-playfair font-bold text-3xl">15+</div>
              <div className="font-inter text-xs font-medium opacity-90 mt-0.5">Tahun Pengalaman</div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:pl-8">
            <p className="section-tag mb-4">Tentang Kami</p>
            <h2 className="font-playfair font-bold text-4xl md:text-5xl text-warm-brown leading-tight mb-6">
              Tradisi Rasa yang{' '}
              <span className="italic text-gold">Tak Tergantikan</span>
            </h2>
            <p className="font-inter text-gray-500 leading-relaxed mb-5">
              La Farine lahir dari kecintaan mendalam terhadap seni membuat roti. Sejak 2008, kami telah melayani ribuan keluarga di seluruh kota dengan roti dan pastry artisan yang dibuat dari hati.
            </p>
            <p className="font-inter text-gray-500 leading-relaxed mb-8">
              Setiap adonan kami uleni dengan tangan, setiap roti kami panggang dengan penuh perhatian. Kami percaya bahwa roti yang baik bukan hanya soal rasa — tapi soal kenangan yang tercipta bersama setiap santapan.
            </p>

            {/* Values */}
            <div className="space-y-4 mb-10">
              {[
                { title: 'Tanpa Pengawet', desc: 'Semua produk dibuat 100% alami, bebas pengawet dan pewarna buatan.' },
                { title: 'Dipanggang Segar', desc: 'Produksi dimulai pukul 04.00 dini hari agar tersedia segar setiap pagi.' },
                { title: 'Resep Turun-Temurun', desc: 'Resep warisan leluhur yang terus kami jaga dan sempurnakan.' },
              ].map((v) => (
                <div key={v.title} className="flex gap-4 items-start">
                  <div className="mt-1 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                  </div>
                  <div>
                    <div className="font-inter font-semibold text-warm-brown text-sm">{v.title}</div>
                    <div className="font-inter text-gray-400 text-xs mt-0.5">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-primary"
            >
              Kunjungi Toko Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
