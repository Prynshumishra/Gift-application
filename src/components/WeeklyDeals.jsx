const deals = [
  { name: 'Boutique Journal Set', price: '$190.00', original: '$250.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP' },
  { name: 'Blush Rose Bouquet', price: '$140.00', original: '$180.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q' },
  { name: 'Heart Truffle Box', price: '$85.00', original: '$110.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9' },
  { name: 'Purple Glass Candle', price: '$32.00', original: '$45.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrkrceOBfNYiEcQCe3U6UX3SMqaAZbIhwCjRuQ9iRLWf2VZBSVpoCZQl1ehCGjEgVWjXzV6N3R9FbKKnHnmrZn8P29eexnxe-BjD0Vhx9wlUNcieaLpWM2WkH5sYl6S4nfOTLtBL1oLzjUwcOdUqGn3s6yutj1bUTPzKeK_uEa3Tq9MXCk32ToJJPg_IKLb5fAW0S3QpBWvamWDVaXMJUT-WIs3srdH0puPtKyVWaARglPlZQDIesg41U-mvagzpWxjhdORDHPTVrO' },
]

const countdown = [
  { value: '0', label: 'Day' },
  { value: '12', label: 'Hours' },
  { value: '45', label: 'Minutes' },
  { value: '08', label: 'Seconds' },
]

export default function WeeklyDeals() {
  return (
    <section className="py-20 bg-brand-gradient/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-black mb-4">Best Deals For This Week</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-10">Limited time offers on our most requested boutique items. Don't miss out on these exclusive collections.</p>
        <div className="flex justify-center space-x-4 mb-16">
          {countdown.map(({ value, label }) => (
            <div key={label} className="w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center shadow-md border-b-4 border-purple">
              <span className="text-2xl font-bold">{value}</span>
              <span className="text-[10px] uppercase font-bold text-gray-400">{label}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map(({ name, price, original, img }) => (
            <div key={name} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-lg transition group">
              <img alt={name} className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform" src={img} />
              <h4 className="font-bold text-sm">{name}</h4>
              <p className="text-primary font-bold">
                {price} <span className="text-gray-400 line-through text-xs font-normal">{original}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
