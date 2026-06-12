const images = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAGMU2WEjDNV1fOCKkNIEBhJxHdsIIM6d-wWYZECqTts0_VthBp7vaknVTgWpx7BqcDLJjkZMEb7acwZKMlhk3XeDdzDtgLIuesAp16-cKPJCD7_06QAjROLXj3jy6450BBCAg5kYomolKuRE5c3FLgHU28j-albIfvgsG4AOilks3KpEoF1Jx2bjsWdp-yGgzFsSUP5kDcFed7CSleqJo5M1kMXOAr1TG6GdWF2F8dBpGcCF-xdvZhNmsHTk2sKLfF_ImKiMktumz9',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBrkrceOBfNYiEcQCe3U6UX3SMqaAZbIhwCjRuQ9iRLWf2VZBSVpoCZQl1ehCGjEgVWjXzV6N3R9FbKKnHnmrZn8P29eexnxe-BjD0Vhx9wlUNcieaLpWM2WkH5sYl6S4nfOTLtBL1oLzjUwcOdUqGn3s6yutj1bUTPzKeK_uEa3Tq9MXCk32ToJJPg_IKLb5fAW0S3QpBWvamWDVaXMJUT-WIs3srdH0puPtKyVWaARglPlZQDIesg41U-mvagzpWxjhdORDHPTVrO',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcB9TRHkkTieP2H_Mmb166gaSAmZ_MMyuTDe9LZnEhqXC3w5g7o3UFySQe2hGn-eSs6pe0l5hc8KNV4nD7jNFr6bqqtGwE704dwFjiqIVy4DJeq_hXK1Q8l8VY356PMnfvXiTQAu48zzNhzEFUZ2x5xcgRO6XtqA3XJpwsgNd3otq-s-d1r0Mav5uC5sQmP1tN_59qgaBlGyOrgzFlMGafzGaddmutzCsOF-AYcK-1slREHzXUQoWpGWIeSbArSMuhPhSdtP4wMce',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7PlBwKVTMHTsP2UlNHXETr75EFiiN3gVwVkcSvLQQg3RIw3uwWSO6zhvs-sDyTFiXa98MO1l-44PkgsA81wetAmgVho6lM1SS8xF4n6mlJ31ynMPetuLVzMF1LP_PL-zD4sc_XC3v7YTF62kFLi-34lh5ezEytL0WRu09BEXQpsesuyFH6N0FE7jfAQQUN7b2SsOphMn160pTbib4C0uyCINfDcSrvPEjpUdfOh8MEARn6azjLlohlG9rTu-ZluGS92B1BY2Xt0Q',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsXL7x39IWqsDiS6DjkQE27KuP-sx-fxoSylgoe4dBTyW990_-Bn_7-_3e8qvhP31y1_C7IOaJOUHxfv2jl5yrP6WtmYr6zXQkkFzVet4ZAJT7nc3Zjyw2OyG2RidZcO-nxOScNdtbz93IIYRMcACocLCbuPN63w2YJv4uSMO7Rov5AxraUTG2WD0R3HGKKrIddrhb-yzAvEiHCkKsibvxr4XpXU0F4qTEmXhzQApInTrQ6DOXRor87vggbbBWpHzKqvGGzFmKoUP',
]

export default function Gallery() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center mb-12">
        <p className="text-purple font-bold uppercase text-xs mb-2">Our Gallery</p>
        <h2 className="text-3xl font-extrabold text-gray-900">Let's Check Our Photo <span className="text-primary italic">Gallery</span></h2>
      </div>
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, i) => (
          <img key={i} alt="Gallery" className="rounded-2xl w-full h-64 object-cover hover:opacity-90 transition cursor-pointer" src={src} />
        ))}
      </div>
    </section>
  )
}
