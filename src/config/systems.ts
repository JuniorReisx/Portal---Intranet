import {
  Calendar,
  Car,
  Droplets,
  FileText,
  LayoutGrid,
  Video,
  Building2,
  Users,
  Newspaper,
} from 'lucide-react'
import type { SystemApp } from './types'

/**
 * Adicione novos sistemas aqui — o portal renderiza automaticamente.
 * `featured: true` destaca o card na seção principal.
 */
export const systems: SystemApp[] = [
  {
    id: 'sihs-meet',
    name: 'SIHS Meet',
    description: 'Agendamento inteligente de reuniões e salas',
    href: 'https://sihsmeeting.vercel.app/login',
    external: true,
    featured: true,
    badge: 'Novo',
    icon: Video,
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'motorista',
    name: 'Sistema de Motorista',
    description: 'Gestão de frota e solicitações de transporte',
    href: '#',
    featured: true,
    badge: 'Em breve',
    icon: Car,
    color: 'from-sihs-ocean to-sihs-water',
  },
  {
    id: 'sei',
    name: 'SEI Bahia',
    description: 'Processo eletrônico do Governo da Bahia',
    href: 'https://www.sei.ba.gov.br/',
    external: true,
    icon: FileText,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'portal-sistemas',
    name: 'Portal de Sistemas',
    description: 'Acesso centralizado aos sistemas estaduais',
    href: '#',
    icon: LayoutGrid,
    color: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'portal-agua',
    name: 'Portal da Água',
    description: 'Informações e serviços de recursos hídricos',
    href: '#',
    icon: Droplets,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    id: 'rh-bahia',
    name: 'RH Bahia',
    description: 'Recursos humanos e servidores',
    href: 'https://www.rhbahia.ba.gov.br/',
    external: true,
    icon: Users,
    color: 'from-red-500 to-rose-600',
  },
  {
    id: 'facilidades',
    name: 'Portal de Facilidades',
    description: 'Serviços e estrutura da secretaria',
    href: '#',
    icon: Building2,
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'diario',
    name: 'Diário Oficial',
    description: 'Publicações oficiais do Estado',
    href: 'https://www.ba.gov.br/diario',
    external: true,
    icon: Newspaper,
    color: 'from-blue-700 to-blue-900',
  },
  {
    id: 'calendario',
    name: 'Calendário Institucional',
    description: 'Eventos e compromissos da SIHS',
    href: '#',
    icon: Calendar,
    color: 'from-amber-500 to-orange-600',
  },
]
