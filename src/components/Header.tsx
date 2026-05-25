import { Droplets, Waves } from 'lucide-react'

export default function Header() {
  return (
    <header className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=480&fit=crop&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur-md sm:h-16 sm:w-16">
            <Droplets className="h-8 w-8 text-sihs-sky sm:h-9 sm:w-9" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sihs-sky/90 sm:text-sm">
              Governo do Estado da Bahia
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              SIHS <span className="text-gradient font-extrabold">Portal</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Secretaria de Infraestrutura Hídrica e Saneamento — acesso unificado aos
              sistemas, informações e serviços da secretaria.
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-md lg:flex">
          <Waves className="h-8 w-8 text-sihs-sky" strokeWidth={1.5} />
          <div className="text-sm text-white/90">
            <p className="font-semibold text-white">Intranet institucional</p>
            <p className="text-white/70">Versão moderna do portal de sistemas</p>
          </div>
        </div>
      </div>
    </header>
  )
}
