import { useState } from 'react'

const SALE_TABS = ['On Sale', 'Best Seller', 'Top Rated']

const SALE_PRODUCTS = {
  'On Sale': [
    { name: 'Journal Set', price: '$40.00', oldPrice: '$60.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
    { name: 'Luxury Candle', price: '$35.00', oldPrice: '$50.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrkrceOBfNYiEcQCe3U6UX3SMqaAZbIhwCjRuQ9iRLWf2VZBSVpoCZQl1ehCGjEgVWjXzV6N3R9FbKKnHnmrZn8P29eexnxe-BjD0Vhx9wlUNcieaLpWM2WkH5sYl6S4nfOTLtBL1oLzjUwcOdUqGn3s6yutj1bUTPzKeK_uEa3Tq9MXCk32ToJJPg_IKLb5fAW0S3QpBWvamWDVaXMJUT-WIs3srdH0puPtKyVWaARglPlZQDIesg41U-mvagzpWxjhdORDHPTVrO' },
  ],
  'Best Seller': [
    { name: 'Rose Bouquet', price: '$65.00', oldPrice: null, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
    { name: 'Spa Gift Box', price: '$75.00', oldPrice: null, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
  ],
  'Top Rated': [
    { name: 'Wedding Gift Set', price: '$150.00', oldPrice: null, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4' },
    { name: 'Artisan Box', price: '$120.00', oldPrice: null, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
  ],
}

export default function FunFacts() {
  const [saleTab, setSaleTab] = useState(SALE_TABS[0])
  const saleProducts = SALE_PRODUCTS[saleTab]

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-8 md:gap-12">

        {/* Left: stats + product tabs */}
        <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {/* Product tab card */}
          <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm space-y-4">
            <div className="flex justify-around border-b border-gray-100 pb-2">
              {SALE_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSaleTab(tab)}
                  className={`text-xs font-bold pb-2 border-b-2 transition ${
                    saleTab === tab
                      ? 'border-purple text-purple'
                      : 'border-transparent text-gray-400 hover:text-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Products list — switches per tab */}
            <div className="space-y-3">
              {saleProducts.map(({ name, price, oldPrice, img }) => (
                <div key={name} className="flex items-center space-x-3">
                  <img alt={name} className="rounded w-12 h-12 object-cover flex-shrink-0" src={img} />
                  <div className="text-xs">
                    <p className="font-bold">{name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-bold">{price}</span>
                      {oldPrice && <span className="text-gray-400 line-through">{oldPrice}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-rows-2 gap-4">
            <div className="bg-pink-50 p-6 md:p-8 rounded-2xl text-center border-b-4 border-primary">
              <h3 className="text-3xl md:text-4xl font-black text-primary">5k<sup>+</sup></h3>
              <p className="text-sm font-bold text-gray-600">Total Sales</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl text-center shadow-sm border-b-4 border-purple">
              <h3 className="text-3xl md:text-4xl font-black text-purple">9k<sup>+</sup></h3>
              <p className="text-sm font-bold text-gray-600">Happy Clients</p>
            </div>
          </div>
        </div>

        {/* Right: copy */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <p className="text-purple font-bold uppercase text-xs mb-2">Our Funfact</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-5 md:mb-6 leading-tight">
            We Are <span className="text-primary italic">Giftora, Amaze</span> With Perfect Gift.
          </h2>
          <p className="text-gray-500 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
            Dedicated to the art of gift-giving. We combine premium lifestyle items with exquisite presentation to ensure your message of appreciation is delivered perfectly every single time.
          </p>
          <div className="bg-purple text-white p-6 md:p-8 rounded-2xl inline-block shadow-xl">
            <h3 className="text-3xl md:text-4xl font-black">150<sup>+</sup></h3>
            <p className="font-bold text-sm">Team Workers</p>
          </div>
        </div>

      </div>
    </section>
  )
}
