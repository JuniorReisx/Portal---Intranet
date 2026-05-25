import { LayoutGrid } from 'lucide-react'
import { systems } from '../config/systems'
import SystemCard from './SystemCard'

export default function SystemsGrid() {
  const featured = systems.filter((s) => s.featured)
  const others = systems.filter((s) => !s.featured)

  return (
    <aside className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg sm:p-6 lg:sticky lg:top-24">
      <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sihs-ocean to-sihs-water text-white shadow-md">
          <LayoutGrid className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-sihs-navy">Sistemas e Acessos</h2>
          <p className="text-xs text-slate-500">Atalhos rápidos para os portais</p>
        </div>
      </div>

      {featured.length > 0 && (
        <div className="mb-5 space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sihs-water">
            Destaques
          </p>
          {featured.map((system) => (
            <SystemCard key={system.id} system={system} />
          ))}
        </div>
      )}

      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
        Todos os sistemas
      </p>
      <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
        {others.map((system) => (
          <SystemCard key={system.id} system={system} compact grid />
        ))}
      </div>
    </aside>
  )
}
