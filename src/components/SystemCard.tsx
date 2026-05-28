import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { SystemApp } from '../config/types'

function isInternalRoute(href: string) {
  return href.startsWith('/')
}

type Props = {
  system: SystemApp
  compact?: boolean
  grid?: boolean
}

export default function SystemCard({ system, compact = false, grid = false }: Props) {
  const Icon = system.icon

  if (grid) {
    const inner = (
      <>
        <div
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${system.color} text-white shadow-md`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <p className="mt-2.5 line-clamp-2 text-center text-[11px] font-bold leading-tight text-sihs-navy">
          {system.name}
        </p>
        {system.badge && (
          <span className="absolute right-1.5 top-1.5 rounded-md bg-sihs-water px-1.5 py-0.5 text-[8px] font-bold uppercase text-white">
            {system.badge}
          </span>
        )}
      </>
    )

    const className =
      'group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/80 p-3 transition hover:border-sihs-water/50 hover:bg-white hover:shadow-md'

    if (system.external) {
      return (
        <a href={system.href} target="_blank" rel="noopener noreferrer" className={className}>
          {inner}
        </a>
      )
    }
    if (isInternalRoute(system.href)) {
      return (
        <Link to={system.href} className={className}>
          {inner}
        </Link>
      )
    }
    return (
      <a href={system.href} className={className}>
        {inner}
      </a>
    )
  }

  const content = (
    <>
      <div
        className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${system.color} text-white shadow-md ${
          compact ? 'h-11 w-11' : 'h-14 w-14'
        }`}
      >
        <Icon className={compact ? 'h-5 w-5' : 'h-7 w-7'} strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-sihs-navy">{system.name}</h3>
          {system.badge && (
            <span className="shrink-0 rounded-full bg-sihs-water px-2 py-0.5 text-[9px] font-bold uppercase text-white">
              {system.badge}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm leading-snug text-slate-500">{system.description}</p>
      </div>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-sihs-water opacity-60 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  )

  const className = `group flex items-center gap-4 rounded-2xl border border-slate-100 bg-gradient-to-r from-slate-50 to-white p-4 transition hover:border-sihs-water/40 hover:shadow-md ${
    system.featured ? 'ring-1 ring-sihs-water/30' : ''
  }`

  if (system.external) {
    return (
      <a href={system.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    )
  }

  if (isInternalRoute(system.href)) {
    return (
      <Link to={system.href} className={className}>
        {content}
      </Link>
    )
  }

  return (
    <a href={system.href} className={className}>
      {content}
    </a>
  )
}
