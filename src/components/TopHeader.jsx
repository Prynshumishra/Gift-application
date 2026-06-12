export default function TopHeader() {
  return (
    <header className="border-b border-gray-100 py-2 text-xs text-gray-600">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            info@giftora.com
          </span>
          <span className="flex items-center">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +01 123 456 789
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <a className="hover:text-primary" href="#">Help?</a>
          <div className="flex items-center space-x-3 border-l pl-4 border-gray-200">
            <select className="border-none bg-transparent py-0 pr-8 text-xs focus:ring-0">
              <option>English</option>
              <option>Spanish</option>
            </select>
            <select className="border-none bg-transparent py-0 pr-8 text-xs focus:ring-0">
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
