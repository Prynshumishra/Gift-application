import { useState } from 'react'

const TABS = ['Home & Living', 'Flowers & Bouquets', 'Gifts Box', 'Occasion Gifts']

const PRODUCTS = {
  'Home & Living': [
    { label: 'NEW', labelColor: 'bg-purple', name: 'Luxury Candle Set', rating: '★★★★★', price: '$45.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
    { label: 'SALE', labelColor: 'bg-primary', name: 'Ceramic Vase Trio', rating: '★★★★☆', price: '$78.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
    { label: 'TOP', labelColor: 'bg-gray-500', name: 'Cozy Throw Blanket', rating: '★★★★★', price: '$59.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
  ],
  'Flowers & Bouquets': [
    { label: 'HOT', labelColor: 'bg-primary', name: 'Rose Bouquet', rating: '★★★★★', price: '$65.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
    { label: 'NEW', labelColor: 'bg-purple', name: 'Lily Garden Set', rating: '★★★★☆', price: '$85.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcB9TRHkkTieP2H_Mmb166gaSAmZ_MMyuTDe9LZnEhqXC3w5g7o3UFySQe2hGn-eSs6pe0l5hc8KNV4nD7jNFr6bqqtGwE704dwFjiqIVy4DJeq_hXK1Q8l8VY356PMnfvXiTQAu48zzNhzEFUZ2x5xcgRO6XtqA3XJpwsgNd3otq-s-d1r0Mav5uC5sQmP1tN_59qgaBlGyOrgzFlMGafzGaddmutzCsOF-AYcK-1slREHzXUQoWpGWIeSbArSMuhPhSdtP4wMce' },
    { label: 'BEST', labelColor: 'bg-gray-500', name: 'Mixed Wildflowers', rating: '★★★★★', price: '$42.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
  ],
  'Gifts Box': [
    { label: 'LIMITED', labelColor: 'bg-gray-500', name: 'Artisan Gift Box', rating: '★★★★★', price: '$120.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
    { label: 'HOT', labelColor: 'bg-primary', name: 'Chocolate Hamper', rating: '★★★★☆', price: '$95.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
    { label: 'NEW', labelColor: 'bg-purple', name: 'Spa Gift Box', rating: '★★★★★', price: '$75.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
  ],
  'Occasion Gifts': [
    { label: 'BEST', labelColor: 'bg-purple', name: 'Birthday Bundle', rating: '★★★★★', price: '$89.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcB9TRHkkTieP2H_Mmb166gaSAmZ_MMyuTDe9LZnEhqXC3w5g7o3UFySQe2hGn-eSs6pe0l5hc8KNV4nD7jNFr6bqqtGwE704dwFjiqIVy4DJeq_hXK1Q8l8VY356PMnfvXiTQAu48zzNhzEFUZ2x5xcgRO6XtqA3XJpwsgNd3otq-s-d1r0Mav5uC5sQmP1tN_59qgaBlGyOrgzFlMGafzGaddmutzCsOF-AYcK-1slREHzXUQoWpGWIeSbArSMuhPhSdtP4wMce' },
    { label: 'HOT', labelColor: 'bg-primary', name: 'Wedding Gift Set', rating: '★★★★★', price: '$150.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4' },
    { label: 'NEW', labelColor: 'bg-gray-500', name: 'Anniversary Box', rating: '★★★★☆', price: '$110.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
  ],
}

const IMG_SIDE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4'

export default function PopularItems() {
  const [activeTab, setActiveTab] = useState(TABS[0])
  const products = PRODUCTS[activeTab]

  return (
    <section className="py-10 md:py-16 bg-pink-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 gap-4">
          <div>
            <p className="text-primary font-bold uppercase text-xs mb-1">Popular Items</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Most Popular <span className="text-purple">Products</span></h2>
          </div>
          {/* Tab nav — horizontal scroll on mobile */}
          <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full font-semibold text-xs md:text-sm transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-purple text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-purple hover:text-purple'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Side promo image — desktop only */}
          <div className="hidden lg:block lg:w-1/4 relative rounded-2xl overflow-hidden h-80">
            <img alt="Popular Items Promo" className="w-full h-full object-cover" src={IMG_SIDE} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-5">
              <h3 className="text-white font-bold text-lg">Curated Picks</h3>
              <p className="text-white/80 text-xs">Handpicked for every occasion</p>
            </div>
          </div>

          {/* Products grid — changes with active tab */}
          <div className="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {products.map(({ label, labelColor, name, price, rating, img }) => (
              <div key={name} className="p-4 bg-white border border-gray-100 rounded-2xl group relative shadow-sm hover:shadow-md transition product-card">
                <span className={`absolute top-2 right-2 ${labelColor} text-white text-[10px] px-2 py-0.5 rounded z-10`}>{label}</span>
                <img alt={name} className="w-full h-36 md:h-44 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-500" src={img} />
                <h4 className="font-bold text-sm">{name}</h4>
                <div className="flex text-yellow-400 text-xs my-1">{rating}</div>
                <p className="text-primary font-bold text-sm">{price}</p>
                <button className="mt-3 w-full border border-purple text-purple text-xs py-2 rounded-full group-hover:bg-purple group-hover:text-white transition">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
