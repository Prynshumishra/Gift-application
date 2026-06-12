const CART_PATH = 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z'

const products = [
  { label: 'NEW', labelColor: 'bg-purple', name: 'Luxury Journal Set', rating: '★★★★★', price: '$250.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
  { label: 'BEST', labelColor: 'bg-primary', name: 'Premium Bouquet', rating: '★★★★☆', price: '$180.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
  { label: 'LIMITED', labelColor: 'bg-gray-500', name: 'Artisan Chocolates', rating: '★★★★★', price: '$120.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
]

export default function PremiumGifts() {
  return (
    <section className="py-10 md:py-16">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-8 md:gap-12">
        <div className="lg:w-1/3 text-center lg:text-left">
          <p className="text-primary font-bold uppercase text-xs mb-2">Premium Gifts</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 md:mb-4">
            Experience <span className="text-purple">Premium Gifts</span> And Products
          </h2>
          <p className="text-gray-500 mb-5 md:mb-6 text-sm md:text-base">
            Discover our exclusive range of boutique items, carefully selected for quality and elegance.
          </p>
          <button className="bg-purple text-white py-2.5 md:py-3 px-7 md:px-8 rounded-full font-semibold hover:bg-primary transition shadow-md text-sm md:text-base">
            Explore More →
          </button>
        </div>
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 w-full">
          {products.map(({ label, labelColor, name, rating, price, img }) => (
            <div key={name} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm relative product-card group">
              <div className={`absolute top-2 right-2 ${labelColor} text-white text-[10px] px-2 py-0.5 rounded z-10`}>{label}</div>
              <img alt={name} className="w-full h-40 md:h-48 object-cover mb-4 rounded-xl group-hover:scale-105 transition-transform duration-500" src={img} />
              <div className="text-center">
                <h4 className="font-bold text-sm">{name}</h4>
                <div className="flex justify-center text-yellow-400 text-xs my-2">{rating}</div>
                <p className="text-primary font-bold">{price}</p>
              </div>
              <div className="cart-overlay absolute bottom-4 left-1/2 -translate-x-1/2">
                <button className="bg-purple text-white p-2 rounded-full shadow-lg hover:bg-primary transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={CART_PATH} />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
