import * as Euro from '../scripts/europarty'
import { Party } from '../scripts/party'

/**
 * Deklaracja partii politycznej.
 * @param {string} name - Nazwa partii.
 * @param {string} description - Opis ideologii partii.
 * @param {string} color - Kolor partii w HEX.
 * @param {Euro.Europarty | Euro.Europarty[]} europarty - Przynależność do partii europejskiej.
 * Możliwe europartie: @param {Euro.EPP | Euro.SD | Euro.RE | Euro.G | Euro.ECR | Euro.PfE | Euro.ESN | Euro.GUE} europarty.
 * @param {number} [leftism] - Miejsce zajmowane przez partie w ławach sejmowych, gdzie 1 to lewica, a 0 prawica. Każda partia powinna mieć inną wartość od 0 do 1.
 */

export const Naprzod = new Party(
  'Naprzód!',
  'socjalliberalizm, cenrtrum',
  '#F57C00',
  Euro.RE,
  0.6
)

export const BialoCzerwoni = new Party(
  'Bialo-Czerwoni',
  'nacjonalizm, eurosceptycyzm',
  '#D32F2F',
  Euro.PfE,
  0.2
)

export const Wspolnie = new Party(
  'Wspólnie',
  'socjaldemokracja',
  '#ab47bc',
  Euro.SD,
  0.9
)

export const UKL = new Party(
  'Unia Konserwatywno-Ludowa',
  'konserwatyzm, chadecja, agraryzm',
  '#00BCD4',
  [Euro.EPP, Euro.ECR],
  0.4
)

export const Alternatywa = new Party(
  'Alternatywa',
  'libertarianizm, leseferyzm',
  '#FFB300',
  Euro.RE,
  0.45
)
export const Zieloni = new Party(
  'Zieloni',
  'zielona polityka, progresywizm',
  '#43A047',
  Euro.G,
  0.7
)
export const Demokraci = new Party(
  'Demokraci++',
  'liberalny konserwatyzm',
  '#009688',
  Euro.EPP,
  0.5
)
export const KoronaPolska = new Party(
  'Korona Polska',
  'monarchizm, fundamentalizm',
  '#607D8B',
  Euro.ESN,
  0
)
export const Godnosc = new Party(
  'Godność',
  'socjalizm demokratyczny',
  '#880E4F',
  Euro.GUE,
  1
)

export const GetParties = (): Party[] => [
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
