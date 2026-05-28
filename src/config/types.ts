import type { LucideIcon } from 'lucide-react'

export type NavLink = {
  label: string
  href: string
  external?: boolean
}

export type NavSection = {
  id: string
  label: string
  links: NavLink[]
}

export type SystemApp = {
  id: string
  name: string
  description: string
  href: string
  external?: boolean
  featured?: boolean
  badge?: string
  icon: LucideIcon
  color: string
}

export type Announcement = {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  href?: string
  tag?: string
}

export type RamaisEntry = {
  id: string
  setor: string
  nome: string
  ramal: string
  telefone?: string
}
