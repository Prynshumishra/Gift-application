const IMG_PROMO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcB9TRHkkTieP2H_Mmb166gaSAmZ_MMyuTDe9LZnEhqXC3w5g7o3UFySQe2hGn-eSs6pe0l5hc8KNV4nD7jNFr6bqqtGwE704dwFjiqIVy4DJeq_hXK1Q8l8VY356PMnfvXiTQAu48zzNhzEFUZ2x5xcgRO6XtqA3XJpwsgNd3otq-s-d1r0Mav5uC5sQmP1tN_59qgaBlGyOrgzFlMGafzGaddmutzCsOF-AYcK-1slREHzXUQoWpGWIeSbArSMuhPhSdtP4wMce'
const IMG_HERO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4'

export default function HeroSection() {
  return (
    <section className="container mx-auto px-4 py-4 md:py-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">

        {/* Left Small Promo — hidden on mobile, shown md+ */}
        <div className="hidden md:block lg:col-span-1 rounded-2xl overflow-hidden relative h-64 md:h-80 lg:h-[500px] group bg-pink-50">
          <img alt="Special Promo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={IMG_PROMO} />
          <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
            <p className="text-white text-xs">Start $10.99</p>
            <h2 className="text-white text-lg md:text-xl font-bold mb-3">Special Gifts Box For Your Love</h2>
            <button className="bg-primary text-white py-1.5 px-5 rounded-full w-max text-sm hover:bg-purple transition shadow-lg">Shop Now →</button>
          </div>
        </div>

        {/* Main Hero */}
        <div className="lg:col-span-3 rounded-2xl overflow-hidden relative h-64 sm:h-80 md:h-96 lg:h-[500px] bg-brand-gradient">
          {/* Text content */}
          <div className="absolute inset-0 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center z-10 w-full lg:max-w-xl lg:pr-16">
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Best Gift Shop</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-3 md:mb-4">
              Choose Perfect <br /><span className="text-purple">Gifts</span> From Us
            </h1>
            <p className="text-gray-600 mb-5 md:mb-8 text-sm md:text-base max-w-xs md:max-w-md hidden sm:block">
              Experience the joy of giving with our curated collection of luxury gift sets designed for every special occasion.
            </p>
            <button className="bg-purple text-white py-2 md:py-3 px-6 md:px-8 rounded-full w-max text-sm md:text-lg font-semibold shadow-lg hover:bg-primary transition-all duration-300">
              Shop Now →
            </button>
          </div>

          {/* Hero image — faded on mobile */}
          <img
            alt="Hero Image"
            className="absolute right-0 top-0 h-full w-1/2 object-cover z-0 opacity-30 sm:opacity-60 lg:opacity-100"
            src={IMG_HERO}
          />

          {/* Slider controls */}
          <div className="absolute bottom-4 md:bottom-10 right-4 md:right-10 flex space-x-2 z-10">
            <button className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-purple text-purple hover:bg-purple hover:text-white flex items-center justify-center transition text-sm">←</button>
            <button className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-purple text-purple hover:bg-purple hover:text-white flex items-center justify-center transition text-sm">→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
