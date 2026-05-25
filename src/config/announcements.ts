import type { Announcement } from './types'

export const announcements: Announcement[] = [
  {
    id: 'ebest',
    title: 'X EBEST — Encontro Baiano de Estatística',
    subtitle: 'Inteligência Artificial e Ciência de Dados',
    description:
      'Participe do maior encontro de estatística da Bahia. Palestras, workshops e networking com especialistas.',
    image:
      'https://images.unsplash.com/photo-1540575467061-17850c4df361?w=1200&h=700&fit=crop&q=80',
    tag: 'Evento',
    href: '#',
  },
  {
    id: 'sihs-meet',
    title: 'SIHS Meet já está no ar',
    subtitle: 'Agendamento de reuniões simplificado',
    description:
      'Gerencie salas, horários e aprovações em um só lugar. Acesse pelo portal e organize sua agenda.',
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&h=700&fit=crop&q=80',
    tag: 'Novo sistema',
    href: 'https://sihsmeeting.vercel.app/login',
  },
  {
    id: 'infra',
    title: 'Infraestrutura Hídrica e Saneamento',
    subtitle: 'Compromisso com a Bahia',
    description:
      'A SIHS trabalha pela gestão sustentável dos recursos hídricos e pelo saneamento básico em todo o estado.',
    image:
      'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&h=700&fit=crop&q=80',
    tag: 'Institucional',
    href: '#',
  },
]
