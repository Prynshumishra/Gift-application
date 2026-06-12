const IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EDWmDIFmtxb4JWxRZWjH5KqV8vNAIfBG4VWcs6IaN-4bR3YDYhnzTKYV2juC_KsdI9LT8YU1Z7ZHBRov-P39bn7iFyKc9udkOVr-gjK1gMcmW7ijwzH9xQwrS0E7lwKs0A0KE3WFCyGy2yOwm5IRsvmGbqAhJkyLhuaxPCNFvDB8T2OLqkMQdeM50zczzQ49Y8TkwFC_rbtLTaZySBZydt9nRgWh9q35anXKTRsGHXS2StrYVRGuZwm5u67H_puqG50elCFffml4'

const features = ['Premium Boutique Experience', 'Hand-Wrapped Presentation', 'Curated Quality Products', 'Express Worldwide Delivery']

export default function AboutSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-10 md:gap-16">
        <div className="lg:w-1/2 relative w-full">
          <img alt="About Giftora" className="rounded-3xl shadow-2xl w-full" src={IMG} />
          <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 bg-purple text-white p-4 md:p-6 rounded-2xl shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold">20</h3>
            <p className="text-[10px] md:text-xs uppercase font-bold">Years Of Experience</p>
          </div>
        </div>
        <div className="lg:w-1/2 text-center lg:text-left">
          <p className="text-purple font-bold uppercase text-xs mb-2">About Us</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 md:mb-6 text-gray-900 leading-tight">
            We Provide Best And Quality <span className="text-primary italic">Gifts Box</span> Product For You
          </h2>
          <p className="text-gray-500 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
            Giftora was founded on the belief that every gift tells a story. From luxury leather journals to the freshest artisanal bouquets, we curate items that embody sophistication and thoughtfulness.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10 text-left">
            {features.map((f) => (
              <div key={f} className="flex items-center space-x-2 text-sm font-bold">
                <span className="text-primary">✓</span> {f}
              </div>
            ))}
          </div>
          <button className="bg-purple text-white py-2.5 md:py-3 px-7 md:px-8 rounded-full font-bold hover:bg-primary transition shadow-lg text-sm md:text-base">
            Discover More →
          </button>
        </div>
      </div>
    </section>
  )
}
