const banners = [
  {
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcB9TRHkkTieP2H_Mmb166gaSAmZ_MMyuTDe9LZnEhqXC3w5g7o3UFySQe2hGn-eSs6pe0l5hc8KNV4nD7jNFr6bqqtGwE704dwFjiqIVy4DJeq_hXK1Q8l8VY356PMnfvXiTQAu48zzNhzEFUZ2x5xcgRO6XtqA3XJpwsgNd3otq-s-d1r0Mav5uC5sQmP1tN_59qgaBlGyOrgzFlMGafzGaddmutzCsOF-AYcK-1slREHzXUQoWpGWIeSbArSMuhPhSdtP4wMce',
    overlay: 'bg-black/40', tagColor: 'bg-primary', tag: 'GIFT BOX',
    title: 'Awesome Gifts Box Collections', cta: 'SHOP NOW',
  },
  {
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4',
    overlay: 'bg-purple/40', tagColor: 'bg-purple', tag: 'OCCASION GIFT',
    title: 'Best Occasion Gifts Collections', cta: 'DISCOVER NOW',
  },
  {
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrkrceOBfNYiEcQCe3U6UX3SMqaAZbIhwCjRuQ9iRLWf2VZBSVpoCZQl1ehCGjEgVWjXzV6N3R9FbKKnHnmrZn8P29eexnxe-BjD0Vhx9wlUNcieaLpWM2WkH5sYl6S4nfOTLtBL1oLzjUwcOdUqGn3s6yutj1bUTPzKeK_uEa3Tq9MXCk32ToJJPg_IKLb5fAW0S3QpBWvamWDVaXMJUT-WIs3srdH0puPtKyVWaARglPlZQDIesg41U-mvagzpWxjhdORDHPTVrO',
    overlay: 'bg-primary/40', tagColor: 'bg-primary', tag: 'HOT SALE',
    title: 'Scented Candles Up To 30% Off', cta: 'DISCOVER NOW',
  },
]

export default function PromoBanners() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {banners.map(({ img, overlay, tagColor, tag, title, cta }) => (
          <div key={tag} className="rounded-2xl overflow-hidden relative group h-64">
            <img alt="Banner" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={img} />
            <div className={`absolute inset-0 ${overlay} flex flex-col justify-center p-8`}>
              <span className={`${tagColor} text-white text-[10px] w-max px-2 py-0.5 rounded mb-2`}>{tag}</span>
              <h3 className="text-white text-xl font-bold mb-4">{title}</h3>
              <a className="text-white border-b-2 border-white w-max font-semibold hover:text-brand-pink transition-colors" href="#">{cta}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
