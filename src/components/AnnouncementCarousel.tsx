import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import type { Announcement } from '../config/types'

type Props = {
  items: Announcement[]
}

export default function AnnouncementCarousel({ items }: Props) {
  const [index, setIndex] = useState(0)

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % items.length)
  }, [items.length])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length)
  }, [items.length])

  useEffect(() => {
    const timer = setInterval(next, 8000)
    return () => clearInterval(timer)
  }, [next])

  const current = items[index]

  return (
    <section className="relative h-[min(520px,70vh)] min-h-[360px] overflow-hidden rounded-3xl bg-sihs-navy shadow-xl ring-1 ring-black/5">
      {items.map((item, i) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === index ? 'z-10 opacity-100' : 'z-0 opacity-0'
          }`}
        >
          <img src={item.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-sihs-navy/95 via-sihs-navy/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-sihs-navy/80 via-transparent to-transparent" />
        </div>
      ))}

      <div className="relative z-20 flex h-full flex-col justify-end p-6 sm:p-10">
        {current.tag && (
          <span className="mb-4 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-sihs-sky backdrop-blur-sm">
            {current.tag}
          </span>
        )}
        <h2 className="max-w-xl text-2xl font-extrabold leading-tight text-white sm:text-4xl">
          {current.title}
        </h2>
        <p className="mt-2 text-lg font-semibold text-sihs-sky sm:text-xl">{current.subtitle}</p>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
          {current.description}
        </p>
        {current.href && (
          <a
            href={current.href}
            target={current.href.startsWith('http') ? '_blank' : undefined}
            rel={current.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-sihs-navy shadow-lg transition hover:bg-sihs-mist hover:shadow-xl"
          >
            Saiba mais
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>

      <div className="absolute bottom-6 right-6 z-20 flex gap-2">
        <button
          type="button"
          onClick={prev}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-sihs-navy shadow-lg transition hover:scale-105"
          aria-label="Anterior"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-sihs-navy shadow-lg transition hover:scale-105"
          aria-label="Próximo"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      <div className="absolute bottom-6 left-6 z-20 flex gap-2">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-10 bg-sihs-sky' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
