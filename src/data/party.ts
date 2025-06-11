import * as Euro from './europarty'

export class Party {
  name: string
  description: string
  color: string
  europarty: Euro.Europarty | Euro.Europarty[]
  constructor(
    name: string,
    description: string,
    color: string,
    europarty: Euro.Europarty | Euro.Europarty[]
  ) {
    this.name = name
    this.description = description
    this.color = color
    this.europarty = europarty
  }
}

export const Naprzod = new Party(
  'Naprzód!',
  'socjalliberalizm, cenrtrum',
  '#F57C00',
  Euro.RE
)

export const BialoCzerwoni = new Party(
  'Bialo-Czerwoni',
  'nacjonalizm, eurosceptycyzm',
  '#D32F2F',
  Euro.PfE
)

export const Wspolnie = new Party(
  'Wspólnie',
  'socjaldemokracja',
  '#AB47BC',
  Euro.SD
)

export const UKL = new Party(
  'Unia Konserwatywno-Ludowa',
  'konserwatyzm, chadecja, agraryzm',
  '#00BCD4',
  [Euro.EPP, Euro.ECR]
)

export const Alternatywa = new Party(
  'Alternatywa',
  'libertarianizm, leseferyzm',
  '#FFB300',
  Euro.RE
)
export const Zieloni = new Party(
  'Zieloni',
  'zielona polityka, progresywizm',
  '#43A047',
  Euro.G
)
export const Demokraci = new Party(
  'Demokraci++',
  'liberalny konserwatyzm',
  '#00BFA5',
  Euro.EPP
)
export const KoronaPolska = new Party(
  'Korona Polska',
  'monarchizm, fundamentalizm',
  '#607D8B',
  Euro.ESN
)
export const Godnosc = new Party(
  'Godność',
  'socjalizm demokratyczny',
  '#880E4F',
  Euro.GUE
)

export const Parties = [
  Naprzod,
  BialoCzerwoni,
  Wspolnie,
  UKL,
  Alternatywa,
  Zieloni,
  Demokraci,
  KoronaPolska,
  Godnosc,
]
