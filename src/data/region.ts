import { map } from './map'
import { Election } from './election'
import * as P from './party'

const TOTAL = 37563071

export class Region {
  name: string
  n: number
  election: Election

  id: string
  d: string

  population: number

  constructor(name: string, n: number, population: number) {
    this.name = name
    this.n = n
    this.election = new Election([
      27.2, 24.1, 12.8, 11.6, 7.7, 7.2, 5.5, 2.6, 1.3,
    ])

    this.id = map[n - 1].id
    this.d = map[n - 1].d

    this.population = population
  }

  GetColor(): string {
    return this.election.GetMaxColor()
  }

  SetElection(score: number[]): void {
    this.election = new Election(score)
  }

  Popularity(party: P.Party): number {
    const score = this.election.scores.find(([p]) => p === party)
    if (score) {
      return score[1]
    }
    return 0
  }
}

export const PL1 = new Region('Śląskie', 1, 4305126)
export const PL2 = new Region('Kujawsko-pomorskie', 2, 1990323)
export const PL3 = new Region('Wielkopolskie', 3, 3484177)
export const PL4 = new Region('Warmińsko-mazurskie', 4, 1353374)
export const PL5 = new Region('Zachodniopomorskie', 5, 1626876)
export const PL6 = new Region('Dolnośląskie', 6, 2874496)
export const PL7 = new Region('Opolskie', 7, 933349)
export const PL8 = new Region('Łódzkie', 8, 2354135)
export const PL9 = new Region('Pomorskie', 9, 2359956)
export const PL10 = new Region('Lubuskie', 10, 972140)
export const PL11 = new Region('Mazowieckie', 11, 2314990) //5510618
export const PL12 = new Region('Świętokrzyskie', 12, 1163001)
export const PL13 = new Region('Podkarpackie', 13, 2067139)
export const PL14 = new Region('Lubelskie', 14, 2003475)
export const PL15 = new Region('Małopolskie', 15, 3429685)
export const PL16 = new Region('Podlaskie', 16, 1135201)
export const PL17 = new Region('Warszawa', 17, 3195628)

PL1.SetElection([32.2, 22.4, 14.5, 7.7, 7.7, 8.2, 3.6, 2, 1.7])
PL2.SetElection([28.4, 21.3, 13.5, 11.5, 7.1, 8.4, 6.3, 2.4, 1.1])
PL3.SetElection([33.7, 21.3, 13.2, 8.2, 6.2, 7.2, 5.6, 2.5, 2.1])
PL4.SetElection([27.4, 20.4, 14.7, 12.5, 8.3, 8.8, 4.6, 2.1, 1.2])
PL5.SetElection([33.2, 18.4, 12.2, 9.6, 9.6, 6.5, 6.6, 2.2, 1.7])
PL6.SetElection([30.6, 21.6, 9.1, 11.4, 9.4, 7.1, 7.4, 2.1, 1.3])
PL7.SetElection([26.9, 19.2, 10.6, 15.3, 10.1, 5.8, 9.6, 2, 0.5])
PL8.SetElection([24.2, 28.1, 15.2, 10.3, 6.3, 7.1, 5.2, 1.9, 1.7])
PL9.SetElection([38.1, 19.2, 7.1, 7.5, 11.1, 7.5, 7.2, 1.5, 0.8])
PL10.SetElection([31.6, 18.2, 13.6, 8.4, 11.6, 6.7, 7.4, 1.9, 0.6])
PL11.SetElection([16.5, 31.6, 16.3, 14.7, 5.3, 4.1, 5.7, 4.6, 1.2])
PL12.SetElection([16.4, 30.6, 15.7, 18.4, 5.2, 5.5, 4.4, 3.2, 0.6])
PL13.SetElection([14.2, 34.5, 14.1, 16.2, 6.1, 3.4, 6.5, 4.6, 0.4])
PL14.SetElection([14.2, 34.2, 18.3, 14.6, 4.4, 3.8, 5.7, 4.5, 0.3])
PL15.SetElection([22.1, 29.7, 8.1, 17.3, 7.2, 6.5, 3.2, 4.2, 1.7])
PL16.SetElection([22.3, 27.8, 13.6, 15.3, 6.4, 5.2, 4.6, 3.1, 1.7])
PL17.SetElection([34.4, 14.7, 9.7, 4.3, 11.8, 15.7, 5.9, 1.2, 2.3])

export const regions = [
  PL1,
  PL2,
  PL3,
  PL4,
  PL5,
  PL6,
  PL7,
  PL8,
  PL9,
  PL10,
  PL11,
  PL12,
  PL13,
  PL14,
  PL15,
  PL16,
  PL17,
]

export const Results = (regions: Region[]): Election => {
  const scores = []
  for (const region of regions) {
    for (let i = 0; i < region.election.scores.length; i++) {
      if (!scores[i]) {
        scores[i] = 0
      }
      scores[i] += (region.election.scores[i][1] * region.population) / TOTAL
    }
  }

  for (let i = 0; i < scores.length; i++) {
    scores[i] = Math.round(scores[i] * 100) / 100
  }

  return new Election(scores)
}
