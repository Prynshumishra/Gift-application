import { useState } from 'react'

const navLinks = ['Home', 'All Category', 'About', 'Pages', 'Shop', 'Blog', 'Contact']

export default function MainNav() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <span className="text-primary text-2xl md:text-3xl font-bold italic tracking-tighter shrink-0">Giftora</span>

          {/* Desktop nav — centered */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-6 text-sm font-medium absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link, i) => (
              <a key={link} className={i === 0 ? 'text-primary' : 'hover:text-primary transition-colors'} href="#">{link}</a>
            ))}
          </div>

          {/* Right: search + icons */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex relative">
              <input
                className="border border-gray-200 rounded-full text-sm pl-4 pr-10 py-2 focus:border-primary focus:outline-none w-48 lg:w-64"
                placeholder="Search Gift..."
                type="text"
              />
              <button className="absolute right-3 top-2 text-gray-400 hover:text-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <a className="hover:text-purple transition-colors hidden sm:block" href="#">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </a>
              <a className="relative hover:text-purple transition-colors" href="#">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-purple text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
              </a>
              <a className="relative hover:text-purple transition-colors" href="#">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">3</span>
              </a>
            </div>

            {/* Hamburger — mobile only */}
            <button
              className="lg:hidden p-2 text-gray-700 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {/* Mobile search */}
          <div className="relative mt-4 mb-3">
            <input
              className="border border-gray-200 rounded-full text-sm pl-4 pr-10 py-2 focus:border-primary focus:outline-none w-full"
              placeholder="Search Gift..."
              type="text"
            />
            <button className="absolute right-3 top-2 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col space-y-1">
            {navLinks.map((link, i) => (
              <a
                key={link}
                href="#"
                className={`py-2 px-2 text-sm font-medium rounded-lg ${i === 0 ? 'text-primary' : 'text-gray-700 hover:text-primary hover:bg-gray-50'} transition-colors`}
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
