import { useState } from 'react'
import logo from '../assets/logo.png'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative z-50 border-b border-[#E7E3F0] bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1140px] items-center justify-between px-5 md:px-8 xl:px-0">
        
<a
  href="#home"
  aria-label="Biashara Softwares home"
  className="rounded-none border-0 outline-none focus-visible:outline-2 focus-visible:outline-[#FF7A1F] focus-visible:outline-offset-2"
>
  <img
    src={logo}
    alt="Biashara Softwares"
    className="w-[112px] border-0 md:w-[140px]"
  />
</a>


        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-[14px] font-medium transition-colors hover:text-[#5E17EB] ${
                index === 0 ? 'text-[#5E17EB]' : 'text-[#5B5475]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#pricing"
          className="hidden rounded-[10px] bg-[#5E17EB] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#4B10C5] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#FF7A1F] lg:inline-flex"
        >
          Get a quote
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7E3F0] text-[#1D0B45] hover:bg-[#F4EDFF] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1F] lg:hidden"
        >
          <span className="text-2xl leading-none" aria-hidden="true">
            {menuOpen ? '×' : '☰'}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-0 top-full w-full border-b border-[#E7E3F0] bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[1140px] flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#5B5475] hover:bg-[#F4EDFF] hover:text-[#5E17EB]"
              >
                {item.label}
              </a>
            ))}

            <a
             href="#pricing"
             className="hidden rounded-[10px] bg-[#5E17EB] px-5 py-3 text-[14px] font-semibold !text-white transition hover:bg-[#4B10C5] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#FF7A1F] lg:inline-flex"
                >
              Get a quote
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
