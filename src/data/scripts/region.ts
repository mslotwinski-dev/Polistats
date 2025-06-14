import { map } from './map'
import { Election } from './election'
import { Party } from './party'
import { threshold } from '../static/config'

const TOTAL = 37563071

export class Region {
  name: string
  n: number
  election: Election
  mandates: number

  id: string
  d: string

  population: number

  constructor(name: string, n: number, population: number, mandates = 10) {
    this.name = name
    this.n = n
    this.election = new Election([
      27.2, 24.1, 12.8, 11.6, 7.7, 7.2, 5.5, 2.6, 1.3,
    ])

    this.id = map[n - 1].id
    this.d = map[n - 1].d

    this.population = population
    this.mandates = mandates
  }

  GetColor(): string {
    return this.election.GetMaxColor()
  }

  SetElection(score: number[]): void {
    this.election = new Election(score)
  }

  Popularity(party: Party): number {
    const score = this.election.scores.find(([p]) => p === party)
    if (score) {
      return score[1]
    }
    return 0
  }

  Dhondt(): number[] {
    const globalresults = Results(regions).scores

    const quotients: { party: number; value: number }[] = []

    const totalVotes = this.election.scores.reduce(
      (sum, vote) => sum + vote[1],
      0
    )

    const eligibleParties = this.election.scores.map((vote, index) => ({
      index,
      votes: vote[1],
      passedThreshold: false,
    }))

    for (let i = 0; i < eligibleParties.length; i++) {
      eligibleParties[i].passedThreshold =
        globalresults[i][1] >= (totalVotes * threshold) / 100
    }

    eligibleParties.forEach(({ index, votes, passedThreshold }) => {
      if (!passedThreshold) return
      for (let i = 1; i <= this.mandates; i++) {
        quotients.push({
          party: index,
          value: votes / i,
        })
      }
    })

    quotients.sort((a, b) => b.value - a.value)

    const mandates = new Array(this.election.scores.length).fill(0)
    for (let i = 0; i < this.mandates; i++) {
      mandates[quotients[i].party]++
    }

    return mandates
  }
}

export const PL1 = new Region('Śląskie', 1, 4305126, 55)
export const PL2 = new Region('Kujawsko-pomorskie', 2, 1990323, 25)
export const PL3 = new Region('Wielkopolskie', 3, 3484177, 40)
export const PL4 = new Region('Warmińsko-mazurskie', 4, 1353374, 41)
export const PL5 = new Region('Zachodniopomorskie', 5, 1626876, 20)
export const PL6 = new Region('Dolnośląskie', 6, 2874496, 34)
export const PL7 = new Region('Opolskie', 7, 933349, 12)
export const PL8 = new Region('Łódzkie', 8, 2354135, 31)
export const PL9 = new Region('Pomorskie', 9, 2359956, 26)
export const PL10 = new Region('Lubuskie', 10, 972140, 12)
export const PL11 = new Region('Mazowieckie', 11, 2314990, 31) //5510618
export const PL12 = new Region('Świętokrzyskie', 12, 1163001, 16)
export const PL13 = new Region('Podkarpackie', 13, 2067139, 26)
export const PL14 = new Region('Lubelskie', 14, 2003475, 27)
export const PL15 = new Region('Małopolskie', 15, 3429685, 41)
export const PL16 = new Region('Podlaskie', 16, 1135201, 14)
export const PL17 = new Region('Warszawa', 17, 3195628, 32)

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
