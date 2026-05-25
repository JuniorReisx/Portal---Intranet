import { Building2, Droplets, Users, Waves } from 'lucide-react'

const stats = [
  { icon: Droplets, label: 'Recursos hídricos', value: 'Gestão integrada' },
  { icon: Waves, label: 'Saneamento', value: 'Políticas públicas' },
  { icon: Building2, label: 'Infraestrutura', value: 'Obras e projetos' },
  { icon: Users, label: 'Servidores', value: 'Intranet unificada' },
]

export default function QuickStats() {
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {stats.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="group flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-sihs-water/40 hover:shadow-md sm:flex-row sm:items-center"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sihs-mist to-sky-100 text-sihs-ocean transition group-hover:from-sihs-water/20 group-hover:to-sky-200">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              {label}
            </p>
            <p className="mt-0.5 text-sm font-bold text-sihs-navy">{value}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
