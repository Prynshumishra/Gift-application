const IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcB9TRHkkTieP2H_Mmb166gaSAmZ_MMyuTDe9LZnEhqXC3w5g7o3UFySQe2hGn-eSs6pe0l5hc8KNV4nD7jNFr6bqqtGwE704dwFjiqIVy4DJeq_hXK1Q8l8VY356PMnfvXiTQAu48zzNhzEFUZ2x5xcgRO6XtqA3XJpwsgNd3otq-s-d1r0Mav5uC5sQmP1tN_59qgaBlGyOrgzFlMGafzGaddmutzCsOF-AYcK-1slREHzXUQoWpGWIeSbArSMuhPhSdtP4wMce'

export default function VideoSection() {
  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4 bg-brand-gradient rounded-[24px] md:rounded-[40px] overflow-hidden flex flex-col md:flex-row items-center">
        <div className="p-6 sm:p-8 md:p-12 md:w-1/2 text-center md:text-left">
          <p className="text-purple font-bold text-xs uppercase mb-2">Latest Video</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 md:mb-6 leading-tight">
            What Makes Us <span className="text-primary">Different Check</span> Our Video
          </h2>
          <p className="text-gray-600 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
            We pride ourselves on the meticulous detail of our gift selections. Watch our latest feature to see the craft and passion behind every Giftora package.
          </p>
          <button className="bg-purple text-white py-2.5 md:py-3 px-7 md:px-8 rounded-full font-bold hover:bg-primary transition shadow-xl text-sm md:text-base">
            Shop Now →
          </button>
        </div>
        <div className="md:w-1/2 relative w-full h-56 sm:h-72 md:h-[400px]">
          <img alt="Luxury Gifts Arrangement" className="w-full h-full object-cover" src={IMG} />
          <button className="absolute inset-0 flex items-center justify-center group">
            <div className="w-14 h-14 md:w-20 md:h-20 bg-purple/90 text-white rounded-full flex items-center justify-center text-xl md:text-3xl group-hover:bg-primary transition shadow-2xl group-hover:scale-110">
              ▶
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
