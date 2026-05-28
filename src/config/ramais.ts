import type { RamaisEntry } from './types'

function r(setor: string, items: [nome: string, ramal: string][]): RamaisEntry[] {
  const slug = setor
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return items.map(([nome, ramal], i) => ({
    id: `${slug}-${i}`,
    setor,
    nome,
    ramal,
  }))
}

/**
 * Lista de ramais da SIHS — ordem e agrupamento conforme documento institucional.
 */
export const ramais: RamaisEntry[] = [
  ...r('GABINETE', [
    ['MARISE CHASTINET', '5-3883'],
    ['MARISA', '5-6061'],
    ['ADRIANA', '5-6062'],
    ['MARCUS SIMÕES', '5-3885'],
    ['JAMILE', '5-6136'],
    ['QUEZIA', '5-9505'],
  ]),
  ...r('NÚCLEO DE NOTAS TÉCNICAS', [['PATRICIA', '5-9508']]),
  ...r('RECEPÇÃO GABINETE', [['SHEILA', '5-6124']]),
  ...r('COPA GABINETE', [['NENA / GOUVEIA', '5-9504']]),
  ...r('ASSESSORIA ESPECIAL', [
    ['REINAN', '5-9887'],
    ['MURILO', '5-6270'],
    ['ALAINE', '5-6278'],
  ]),
  ...r('ASSESSORIA TÉCNICA DO GABINETE', [['DANILO / VALERIO', '5-6275']]),
  ...r('ASSESSORIA TÉCNICA', [['ADELI / JORLANE / JOLINE', '5-6121']]),
  ...r('ASSESSORIA DE COMUNICAÇÃO', [
    ['JANAÍNA', '5-6218'],
  ]),
  ...r('APG (CPO E CGTIC)', [
    ['FABIO', '5-9430'],
    ['RENATA', '5-9439'],
    ['RICARDO', '5-9500'],
    ['CARIBÉ', '5-6673'],
    ['REGINA', '5-6236'],
    ['FATIMA', '5-6069'],
  ]),
  ...r('PORTAL DA ÁGUA', [['PABLO', '5-6246']]),
  ...r('COORDENAÇÃO CONTROLE INTERNO', [['ELZILENE', '5-6111']]),
  ...r('OUVIDORIA', [['DIONE', '5-6222']]),
  ...r('COPA SUBSOLO', [['NALVA', '5-6695']]),
  ...r('RECEPÇÃO TÉRREO', [
    ['NICE', '5-6693'],
    ['SIMONE', '5-6135'],
  ]),
  ...r('DIRETORIA GERAL', [
    ['KARLA PARRACHO', '5-6067'],
    ['IRACEMA / ROSÁLIA', '5-3886'],
    ['WALESKA / SHEILA', '5-6138'],
  ]),
  ...r('CONTRATOS E CONVÊNIOS', [
    ['IALE', '5-6290'],
    ['MONALIZA', '5-6609'],
  ]),
  ...r('COPEL', [['ANA EMÍLIA', '5-6550']]),
  ...r('DIRETORIA ADMINISTRATIVA', [
    ['SÍNTIA SANTOS', '5-6233'],
    ['LUCIA', '5-6112'],
  ]),
  ...r('COORD. EXEC. ORÇAMENTÁRIA', [['ÉRICA / LILIANE', '5-6963']]),
  ...r('COORD. RECURSOS HUMANOS', [
    ['JULIANA', '5-9891'],
    ['ANA', '5-6694'],
  ]),
  ...r('COORD. MAT. E PATRIMÔNIO', [
    ['ROCHA', '5-9894'],
    ['MONTE / DENISE', '5-6119'],
  ]),
  ...r('COORD. SERVIÇOS GERAIS', [
    ['ROBERTO', '5-6232'],
    ['AUGUSTO', '5-6115'],
    ['PROTOCOLO APARECIDA / GRAZIELA', '5-9885'],
    ['TRANSPORTE / TIAGO', '5-6268'],
    ['SALA MOTORISTAS', '5-6231'],
    ['MÁRCIA', '5-6120'],
  ]),
  ...r('COORD. SUP. MAN. TIC', [
    ['EMANUEL', '5-6116'],
    ['MAIK / RAFAEL / JULIA', '5-6072'],
  ]),
  ...r('DIRETORIA FINANCEIRA', [
    ['ANDREIA ANDRADE', '5-6297'],
    ['LEANDRO', '5-6600'],
    ['EDNILMA', '5-6127'],
    ['PAULO', '5-6613'],
  ]),
  ...r('RECEPÇÃO 2º ANDAR', [['LARISSA', '5-6229']]),
  ...r('COPA 2º ANDAR', [['LÚCIA / ANA', '5-6139']]),
  ...r('SUPERINT. INF. HÍDRICA', [
    ['CRISLAINE', '5-6064'],
    ['ADRIANA', '5-6549'],
  ]),
  ...r('DIRETORIA SEG. HÍDRICA', [['ELIEZER', '5-6113']]),
  ...r('COORD. SEG. BARRAGENS', [['', '5-6549']]),
  ...r('DIRETORIA PROJ. ESTRATÉGICOS', [['VITOR BUSTANI', '5-6248']]),
  ...r('DIRETORIA REVIT. DE BACIA - DRB', [
    ['IGOR GALVÃO', '5-6223'],
    ['CÁSSIO / VANIA / CLAUDIO', '5-9431'],
    ['', '5-6619'],
  ]),
  ...r('COORD. INT. POLÍTICAS - CIPP', [['PHILIPPE ANDREWS', '5-6285']]),
  ...r('SUPERINT. SANEAMENTO', [
    ['MARCELO FREITAS', '5-6131'],
    ['ELIQUELI', '5-6627'],
    ['RAIMUNDO', '5-6063'],
  ]),
  ...r('DIR. SANEAMENTO URBANO', [
    ['MARLON', '5-6639'],
  ]),
  ...r('DIR. SANEAMENTO RURAL', [['ADRIANA ROCHA', '5-6125']]),
  ...r('COORD. SANEAMENTO RURAL', [
    ['SANDRA / TESSA / ARLENE', '5-6110'],
    ['TÔNIA / FATIMA', '5-6636'],
  ]),
  ...r('ELEVADOR PRIVATIVO', [['CIDA', '5-6142']]),
  ...r('ELEVADOR SOCIAL', [['ROSANGELA / EDVANIA', '5-6130']]),
  ...r('ELEVADOR SERVIÇO', [['LUCIENE', '5-6133']]),
]

/** Grupos na ordem de exibição (para filtro e seções). */
export const ramaisGrupos = [...new Set(ramais.map((entry) => entry.setor))]

export function nomeMatchesQuery(nome: string, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  if (nome.toLowerCase().includes(q)) return true
  return nome
    .split(/\s*\/\s*/)
    .some((part) => part.trim().toLowerCase().includes(q))
}

export function matchesRamaisFilter(
  entry: RamaisEntry,
  query: string,
  setor: string,
): boolean {
  if (setor !== 'todos' && entry.setor !== setor) return false
  const q = query.trim().toLowerCase()
  if (!q) return true
  if (entry.setor.toLowerCase().includes(q)) return true
  if (entry.ramal.includes(q)) return true
  return nomeMatchesQuery(entry.nome, query)
}
