const CART_PATH = 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z'

const items = [
  { label: 'NEW', labelColor: 'bg-purple', name: 'Special Gift Box', price: '$250.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
  { label: null, labelColor: '', name: 'Elegant Bouquet', price: '$180.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
  { label: 'SALE', labelColor: 'bg-primary', name: 'Scented Candle', price: '$45.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrkrceOBfNYiEcQCe3U6UX3SMqaAZbIhwCjRuQ9iRLWf2VZBSVpoCZQl1ehCGjEgVWjXzV6N3R9FbKKnHnmrZn8P29eexnxe-BjD0Vhx9wlUNcieaLpWM2WkH5sYl6S4nfOTLtBL1oLzjUwcOdUqGn3s6yutj1bUTPzKeK_uEa3Tq9MXCk32ToJJPg_IKLb5fAW0S3QpBWvamWDVaXMJUT-WIs3srdH0puPtKyVWaARglPlZQDIesg41U-mvagzpWxjhdORDHPTVrO' },
  { label: null, labelColor: '', name: 'Premium Truffles', price: '$90.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
]

export default function TrendingItems() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Trending Items</h2>
          <a className="text-gray-500 hover:text-purple text-sm flex items-center transition-colors" href="#">
            View More
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map(({ label, labelColor, name, price, img }) => (
            <div key={name} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm relative product-card group">
              {label && <div className={`absolute top-2 right-2 ${labelColor} text-white text-[10px] px-2 py-0.5 rounded z-10`}>{label}</div>}
              <img alt={name} className="w-full h-48 object-cover mb-4 rounded-xl group-hover:scale-105 transition-transform duration-500" src={img} />
              <div className="text-center">
                <h4 className="font-bold text-sm">{name}</h4>
                <div className="flex justify-center text-yellow-400 text-[10px] my-1">★★★★★</div>
                <p className="text-primary font-bold">{price}</p>
              </div>
              <button className="absolute bottom-4 right-4 bg-purple text-white p-2 rounded-full scale-0 group-hover:scale-100 transition-transform hover:bg-primary shadow-lg">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={CART_PATH} />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
