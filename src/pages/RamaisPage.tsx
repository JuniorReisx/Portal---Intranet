import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Filter, Phone, Search } from 'lucide-react'
import { matchesRamaisFilter, ramais, ramaisGrupos } from '../config/ramais'
import type { RamaisEntry } from '../config/types'

function groupBySetor(entries: RamaisEntry[]) {
  const groups: { setor: string; entries: RamaisEntry[] }[] = []
  for (const entry of entries) {
    const last = groups[groups.length - 1]
    if (last?.setor === entry.setor) {
      last.entries.push(entry)
    } else {
      groups.push({ setor: entry.setor, entries: [entry] })
    }
  }
  return groups
}

export default function RamaisPage() {
  const [query, setQuery] = useState('')
  const [setorFilter, setSetorFilter] = useState('todos')

  const filtered = useMemo(
    () => ramais.filter((entry) => matchesRamaisFilter(entry, query, setorFilter)),
    [query, setorFilter],
  )

  const grouped = useMemo(() => groupBySetor(filtered), [filtered])

  return (
    <div className="bg-slate-100/80">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-sihs-water transition hover:text-sihs-ocean"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao portal
        </Link>

        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-md">
            <Phone className="h-7 w-7" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-sihs-navy sm:text-3xl">
              Ramais
            </h1>
            <p className="mt-1 text-sm text-slate-500 sm:text-base">
              Consulta de ramais telefônicos da Secretaria de Infraestrutura Hídrica e Saneamento.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg sm:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nome ou ramal..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-sihs-navy outline-none transition placeholder:text-slate-400 focus:border-sihs-water/50 focus:bg-white focus:ring-2 focus:ring-sihs-water/20"
                aria-label="Buscar ramais"
              />
            </div>
            <div className="relative sm:w-72">
              <Filter className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <select
                value={setorFilter}
                onChange={(e) => setSetorFilter(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-10 text-sm text-sihs-navy outline-none transition focus:border-sihs-water/50 focus:bg-white focus:ring-2 focus:ring-sihs-water/20"
                aria-label="Filtrar por grupo"
              >
                <option value="todos">Todos os grupos</option>
                {ramaisGrupos.map((setor) => (
                  <option key={setor} value={setor}>
                    {setor}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mb-6 text-xs text-slate-500">
            {filtered.length} {filtered.length === 1 ? 'ramal encontrado' : 'ramais encontrados'}
          </p>

          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Nenhum ramal encontrado
              {query ? ` para "${query}"` : ''}
              {setorFilter !== 'todos' ? ` em ${setorFilter}` : ''}.
            </p>
          ) : (
            <div className="space-y-6">
              {grouped.map(({ setor, entries }) => (
                <section key={setor}>
                  <h2 className="rounded-xl bg-slate-200/80 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-sihs-navy">
                    {setor}
                  </h2>
                  <div className="mt-2 overflow-hidden rounded-2xl border border-slate-100">
                    <table className="w-full text-left text-sm">
                      <tbody className="divide-y divide-slate-50">
                        {entries.map((entry) => (
                          <tr key={entry.id} className="transition hover:bg-slate-50/80">
                            <td className="px-4 py-3 font-medium text-sihs-navy">{entry.nome}</td>
                            <td className="px-4 py-3 text-right">
                              <a
                                href={`tel:${entry.ramal.replace(/-/g, '')}`}
                                className="font-semibold text-sihs-water hover:text-sihs-ocean"
                              >
                                {entry.ramal}
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
