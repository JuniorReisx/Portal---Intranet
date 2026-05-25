import type { NavSection } from './types'

export const navSections: NavSection[] = [
  {
    id: 'orgaos',
    label: 'Órgãos e Titulares',
    links: [
      { label: 'Secretário', href: '#' },
      { label: 'Subsecretarias', href: '#' },
      { label: 'Diretorias', href: '#' },
      { label: 'Contatos institucionais', href: '#' },
    ],
  },
  {
    id: 'organogramas',
    label: 'Organogramas',
    links: [
      { label: 'Organograma geral', href: '#' },
      { label: 'Estrutura administrativa', href: '#' },
      { label: 'Unidades descentralizadas', href: '#' },
    ],
  },
  {
    id: 'legislacao',
    label: 'Legislação',
    links: [
      { label: 'Leis estaduais', href: '#' },
      { label: 'Decretos', href: '#' },
      { label: 'Portarias', href: '#' },
    ],
  },
  {
    id: 'normas',
    label: 'Normas e Procedimentos',
    links: [
      { label: 'Manuais', href: '#' },
      { label: 'Instruções normativas', href: '#' },
      { label: 'Fluxos e procedimentos', href: '#' },
    ],
  },
  {
    id: 'links',
    label: 'Links Importantes',
    links: [
      { label: 'Governo da Bahia', href: 'https://www.ba.gov.br/', external: true },
      { label: 'SEI Bahia', href: 'https://www.sei.ba.gov.br/', external: true },
      { label: 'Diário Oficial', href: 'https://www.ba.gov.br/diario', external: true },
      { label: 'RH Bahia', href: 'https://www.rhbahia.ba.gov.br/', external: true },
    ],
  },
]
