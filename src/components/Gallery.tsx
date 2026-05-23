const images = [
  {
    src: 'https://images.pexels.com/photos/30826792/pexels-photo-30826792.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=600',
    alt: 'Sourdough display',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/19498989/pexels-photo-19498989.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=350',
    alt: 'Pastry display',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/31228827/pexels-photo-31228827.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=350',
    alt: 'Danish pastry',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/30667453/pexels-photo-30667453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=600',
    alt: 'Bakery display',
    span: 'col-span-2 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/11288941/pexels-photo-11288941.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=350',
    alt: 'Pastry dessert',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/29226709/pexels-photo-29226709.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=350',
    alt: 'Chef baking',
    span: 'col-span-1 row-span-1',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Galeri</p>
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-warm-brown mb-4">
            Setiap Detail Penuh Cinta
          </h2>
          <p className="divider-ornament text-gold text-sm">✦</p>
          <p className="font-inter text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
            Intip keindahan proses pembuatan dan hasil karya kami yang menggugah selera.
          </p>
        </div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-4 grid-rows-3 gap-4 h-[600px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`${img.span} rounded-2xl overflow-hidden group cursor-pointer`}
            >
              <div className="relative w-full h-full">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-warm-brown/0 group-hover:bg-warm-brown/30 transition-colors duration-300 rounded-2xl flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-8 h-8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile gallery (visible on small screens) */}
        <div className="grid grid-cols-2 gap-4 mt-4 lg:hidden">
          {images.slice(0, 4).map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden h-40">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
