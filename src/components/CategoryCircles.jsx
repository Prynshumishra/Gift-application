const categories = [
  {
    label: 'Gifts Box', count: '30 Items',
    icon: <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V9.236a1 1 0 00-1.447-.894l-4 2a1 1 0 00-.553.894V17zM15.211 6.276a1 1 0 000-1.788l-4.764-2.382a1 1 0 00-.894 0L4.789 4.488a1 1 0 000 1.788l4.764 2.382a1 1 0 00.894 0l4.764-2.382zM4.447 8.342A1 1 0 003 9.236V15a1 1 0 00.553.894l4 2A1 1 0 009 17v-5.764a1 1 0 00-.553-.894l-4-2z" />,
  },
  {
    label: 'Home & Living', count: '25 Items',
    icon: <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />,
  },
  {
    label: 'Jewelry', count: '70 Items',
    icon: <path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26a4 4 0 015.99 5.99L8.148 6.733z" />,
  },
  {
    label: 'Garment Care', count: '40 Items',
    icon: <path d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" />,
  },
  {
    label: 'Office & Stationery', count: '30 Items',
    icon: <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />,
  },
]

export default function CategoryCircles() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4 overflow-x-auto">
        <div className="flex justify-center space-x-8 min-w-max">
          {categories.map(({ label, count, icon }) => (
            <div key={label} className="flex flex-col items-center group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-pink-50 flex items-center justify-center group-hover:bg-purple transition-colors">
                <svg className="w-8 h-8 text-primary group-hover:text-white" fill="currentColor" viewBox="0 0 20 20">
                  {icon}
                </svg>
              </div>
              <span className="mt-2 text-sm font-semibold group-hover:text-purple transition-colors">{label}</span>
              <span className="text-xs text-gray-500">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
