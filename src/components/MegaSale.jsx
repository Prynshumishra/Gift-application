export default function MegaSale() {
  return (
    <section className="container mx-auto px-4 mb-12 md:mb-20">
      <div className="bg-pink-50 rounded-[24px] md:rounded-[40px] p-8 sm:p-12 md:p-16 text-center relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-purple font-bold uppercase tracking-widest text-xs sm:text-sm">mega collections</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 my-3 md:my-4 uppercase leading-tight">
            HUGE SALE UP TO 40% OFF
          </h2>
          <p className="text-gray-600 mb-6 md:mb-8 font-medium text-sm md:text-base">at our boutique outlet stores</p>
          <button className="bg-primary text-white py-3 md:py-4 px-8 md:px-10 rounded-full font-bold shadow-xl hover:bg-purple transition-all duration-300 text-sm md:text-base">
            Shop Now →
          </button>
        </div>
        <div className="absolute -left-10 -bottom-10 w-48 md:w-64 h-48 md:h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -right-10 -top-10 w-48 md:w-64 h-48 md:h-64 bg-purple/10 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
