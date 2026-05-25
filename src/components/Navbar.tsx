import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navSections } from '../config/navigation'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-sihs-navy/95 shadow-nav backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between lg:justify-center">
          <ul className="hidden flex-wrap items-center justify-center lg:flex">
            {navSections.map((section) => {
              const isOpen = activeMenu === section.id
              return (
                <li key={section.id} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMenu(isOpen ? null : section.id)
                    }
                    onMouseEnter={() => setActiveMenu(section.id)}
                    className={`flex items-center gap-1.5 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                      isOpen
                        ? 'bg-white/10 text-white'
                        : 'text-white/85 hover:bg-white/5 hover:text-white'
                    }`}
                    aria-expanded={isOpen}
                  >
                    {section.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className="absolute left-0 top-full z-[60] mt-0 min-w-[240px] rounded-b-xl border border-white/10 bg-sihs-deep py-2 shadow-2xl"
                      onMouseLeave={() => setActiveMenu(null)}
                    >
                      {section.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          className="block px-4 py-2.5 text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                          onClick={() => setActiveMenu(null)}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            className="flex items-center gap-2 py-3.5 text-white lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="text-sm font-semibold uppercase tracking-wide">Menu</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-sihs-deep lg:hidden">
          {navSections.map((section) => (
            <div key={section.id} className="border-b border-white/5 last:border-0">
              <button
                type="button"
                className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold uppercase tracking-wide text-white"
                onClick={() =>
                  setOpenSection(openSection === section.id ? null : section.id)
                }
              >
                {section.label}
                <ChevronDown
                  className={`h-4 w-4 transition ${openSection === section.id ? 'rotate-180' : ''}`}
                />
              </button>
              {openSection === section.id && (
                <div className="space-y-0.5 bg-sihs-navy/40 px-2 pb-3">
                  {section.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="block rounded-lg px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  )
}
