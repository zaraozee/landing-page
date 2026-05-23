export default function Contact() {
  const whatsappNumber = '6281234567890'; // ← Ganti dengan nomor WhatsApp toko
  const whatsappMsg = encodeURIComponent(
    'Halo La Farine! Saya ingin memesan produk Anda. Bisa tolong bantu saya?'
  );

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Info */}
          <div>
            <p className="section-tag mb-4">Hubungi Kami</p>
            <h2 className="font-playfair font-bold text-4xl md:text-5xl text-warm-brown leading-tight mb-6">
              Ayo Kita Buat{' '}
              <span className="italic text-gold">Sesuatu yang Lezat</span>
            </h2>
            <p className="font-inter text-gray-500 leading-relaxed mb-10">
              Kami melayani pesanan kue ulang tahun, hampers, katering, dan pesanan khusus lainnya. Hubungi kami dan tim kami siap membantu!
            </p>

            {/* Contact Cards */}
            <div className="space-y-5">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                  ),
                  label: 'Alamat',
                  value: 'Jl. Roti Artisan No. 88, Jakarta Selatan',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                  ),
                  label: 'Telepon / WhatsApp',
                  value: '+62 812-3456-7890',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  ),
                  label: 'Jam Operasional',
                  value: 'Senin – Sabtu: 06.00 – 20.00\nMinggu: 07.00 – 17.00',
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start p-5 bg-white rounded-2xl border border-amber-100 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-amber-50 text-gold flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-inter font-semibold text-warm-brown text-sm mb-0.5">{item.label}</div>
                    <div className="font-inter text-gray-500 text-sm whitespace-pre-line">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="mt-8 flex gap-3">
              {['Instagram', 'Facebook', 'TikTok'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-4 py-2 rounded-full border border-amber-200 text-warm-brown font-inter text-xs font-medium hover:bg-warm-brown hover:text-white hover:border-warm-brown transition-all"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form / CTA */}
          <div>
            {/* WhatsApp CTA */}
            <div className="bg-warm-brown rounded-3xl p-8 mb-6 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 right-4 text-8xl">🍞</div>
                <div className="absolute bottom-4 left-4 text-7xl">🥐</div>
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <h3 className="font-playfair font-bold text-2xl text-white mb-2">Chat via WhatsApp</h3>
                <p className="font-inter text-white/70 text-sm mb-6 leading-relaxed">
                  Hubungi kami langsung melalui WhatsApp untuk pemesanan cepat dan konsultasi produk.
                </p>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-inter font-semibold text-sm px-8 py-3 rounded-full transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/30"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Mulai Chat Sekarang
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 border border-amber-100 shadow-sm">
              <h3 className="font-playfair font-semibold text-xl text-warm-brown mb-6">Kirim Pesan</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-inter text-xs font-medium text-gray-600 block mb-1.5">Nama</label>
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      className="w-full px-4 py-3 rounded-xl border border-amber-100 bg-cream font-inter text-sm text-gray-700 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-inter text-xs font-medium text-gray-600 block mb-1.5">Telepon</label>
                    <input
                      type="tel"
                      placeholder="+62 ..."
                      className="w-full px-4 py-3 rounded-xl border border-amber-100 bg-cream font-inter text-sm text-gray-700 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-inter text-xs font-medium text-gray-600 block mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="email@anda.com"
                    className="w-full px-4 py-3 rounded-xl border border-amber-100 bg-cream font-inter text-sm text-gray-700 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                  />
                </div>
                <div>
                  <label className="font-inter text-xs font-medium text-gray-600 block mb-1.5">Pesan</label>
                  <textarea
                    rows={4}
                    placeholder="Ceritakan kebutuhan Anda..."
                    className="w-full px-4 py-3 rounded-xl border border-amber-100 bg-cream font-inter text-sm text-gray-700 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full text-center">
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
