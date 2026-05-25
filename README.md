# SIHS Portal

Portal unificado da **Secretaria de Infraestrutura Hídrica e Saneamento (SIHS)** — Governo da Bahia.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 3
- React Router 7
- Lucide React (ícones)

## Desenvolvimento

```bash
npm install
npm run dev
```

## Adicionar um novo sistema

Edite `src/config/systems.ts` e inclua um objeto:

```ts
{
  id: 'meu-sistema',
  name: 'Meu Sistema',
  description: 'Descrição curta',
  href: 'https://url-do-sistema',
  external: true,
  featured: true, // opcional — destaque na sidebar
  badge: 'Novo',  // opcional
  icon: Video,    // ícone do lucide-react
  color: 'from-cyan-500 to-blue-600',
}
```

## Estrutura

- `src/config/` — dados do portal (sistemas, menu, avisos)
- `src/components/` — UI reutilizável
- `src/pages/` — páginas

## Build

```bash
npm run build
npm run preview
```
