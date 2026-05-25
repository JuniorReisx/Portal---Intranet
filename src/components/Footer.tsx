import { Droplets } from 'lucide-react'

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sihs-ocean to-sihs-water text-white shadow-md">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <p className="font-bold text-sihs-navy">
              SIHS — Secretaria de Infraestrutura Hídrica e Saneamento
            </p>
            <p className="text-sm text-slate-500">Governo do Estado da Bahia</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-600">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-sihs-water"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} SIHS. Todos os direitos reservados.
      </div>
    </footer>
  )
}
