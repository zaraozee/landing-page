import { useState } from 'react';

const categories = ['Semua', 'Roti', 'Pastry', 'Kue', 'Minuman'];

const menuItems = [
  {
    id: 1,
    category: 'Roti',
    name: 'Sourdough Klasik',
    desc: 'Roti asam tradisional dengan kulit renyah dan tekstur lembut di dalam.',
    price: 'Rp 45.000',
    tag: 'Best Seller',
    img: 'https://images.pexels.com/photos/30826792/pexels-photo-30826792.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 2,
    category: 'Pastry',
    name: 'Croissant Mentega',
    desc: 'Croissant berlapis-lapis dengan mentega asli, renyah di luar lembut di dalam.',
    price: 'Rp 28.000',
    tag: 'Favorit',
    img: 'https://images.pexels.com/photos/19498989/pexels-photo-19498989.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 3,
    category: 'Roti',
    name: 'Baguette Perancis',
    desc: 'Baguette autentik dengan kerak keemasan dan aroma yang menggugah selera.',
    price: 'Rp 32.000',
    tag: null,
    img: 'https://images.pexels.com/photos/30826793/pexels-photo-30826793.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 4,
    category: 'Kue',
    name: 'Tart Buah Segar',
    desc: 'Tart dengan krim custard lembut dan topping buah-buahan segar pilihan.',
    price: 'Rp 55.000',
    tag: 'Baru',
    img: 'https://images.pexels.com/photos/11288941/pexels-photo-11288941.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 5,
    category: 'Pastry',
    name: 'Danish Mango',
    desc: 'Pastry Denmark dengan isian mangga manis dan krim keju yang lezat.',
    price: 'Rp 35.000',
    tag: 'Best Seller',
    img: 'https://images.pexels.com/photos/31228827/pexels-photo-31228827.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 6,
    category: 'Roti',
    name: 'Roti Gandum Spesial',
    desc: 'Roti gandum utuh kaya serat, sehat dan lezat untuk sarapan sehari-hari.',
    price: 'Rp 38.000',
    tag: 'Sehat',
    img: 'https://images.pexels.com/photos/30350350/pexels-photo-30350350.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 7,
    category: 'Kue',
    name: 'Assorted Pastry Box',
    desc: 'Kotak berisi pilihan pastry dan kue premium untuk berbagai acara.',
    price: 'Rp 120.000',
    tag: 'Paket',
    img: 'https://images.pexels.com/photos/30667453/pexels-photo-30667453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 8,
    category: 'Minuman',
    name: 'Kopi Latte Hangat',
    desc: 'Kopi latte creamy dengan biji kopi single origin pilihan yang menyempurnakan roti Anda.',
    price: 'Rp 32.000',
    tag: null,
    img: 'https://images.pexels.com/photos/10513887/pexels-photo-10513887.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
];

const tagColors: Record<string, string> = {
  'Best Seller': 'bg-amber-100 text-amber-700',
  'Favorit': 'bg-rose-100 text-rose-600',
  'Baru': 'bg-emerald-100 text-emerald-700',
  'Sehat': 'bg-green-100 text-green-700',
  'Paket': 'bg-purple-100 text-purple-700',
};

export default function Menu() {
  const [active, setActive] = useState('Semua');

  const filtered =
    active === 'Semua' ? menuItems : menuItems.filter((m) => m.category === active);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Menu Pilihan</p>
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-warm-brown mb-4">
            Kreasi Terbaik Kami
          </h2>
          <p className="divider-ornament text-gold text-sm">✦</p>
          <p className="font-inter text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
            Setiap produk dibuat dengan resep rahasia turun-temurun dan bahan-bahan berkualitas tinggi.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full font-inter text-sm font-medium transition-all duration-200 border ${
                active === cat
                  ? 'bg-warm-brown text-white border-warm-brown shadow-md'
                  : 'bg-transparent text-warm-brown border-amber-200 hover:border-warm-brown hover:bg-amber-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="bg-cream rounded-2xl overflow-hidden card-hover group cursor-pointer">
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {item.tag && (
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-inter font-semibold ${tagColors[item.tag] || 'bg-gray-100 text-gray-600'}`}
                  >
                    {item.tag}
                  </span>
                )}
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-warm-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="bg-white text-warm-brown font-inter font-semibold text-xs px-4 py-2 rounded-full translate-y-3 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    Pesan Sekarang
                  </a>
                </div>
              </div>
              {/* Info */}
              <div className="p-5">
                <h3 className="font-playfair font-semibold text-lg text-warm-brown mb-1">{item.name}</h3>
                <p className="font-inter text-xs text-gray-400 leading-relaxed mb-4">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-playfair font-bold text-gold text-lg">{item.price}</span>
                  <button className="w-8 h-8 rounded-full bg-warm-brown text-white flex items-center justify-center hover:bg-gold transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-primary"
          >
            Hubungi Kami untuk Menu Lengkap
          </a>
        </div>
      </div>
    </section>
  );
}
