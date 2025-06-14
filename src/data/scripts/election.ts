import * as P from '../static/parties'
import { Region } from './region'
import { Party } from './party'

export class Election {
  scores: [Party, number][]

  constructor(scores: number[]) {
    this.scores = scores.map((score, index) => [P.GetParties()[index], score])
  }

  GetMaxScore(): number {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return Math.max(...this.scores.map(([_, score]) => score))
  }

  GetMaxColor(): string {
    const maxScore = this.GetMaxScore()
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const maxParty = this.scores.find(([_, score]) => score === maxScore)
    if (maxParty) {
      return maxParty[0].color
    }
    return this.scores[0][0].color
  }

  Fix(): number {
    let sum = 0
    for (let i = 0; i < this.scores.length; i++) {
      sum += this.scores[i][1]
    }
    return Number((100 - sum).toFixed(3))
  }
}

export const MaxOf = (regions: Region[], party: Party): number => {
  let max = 0

  for (const region of regions) {
    const score = region.election.scores.find(
      ([p]: [Party, number]) => p === party
    )
    if (score && score[1] > max) {
      max = score[1]
    }
  }

  return max
}

export const SumMandates = (regions: Region[]) => {
  const mandates: { [key: string]: number } = {}

  for (let i = 0; i < regions.length; i++) {
    const dhont = regions[i].Dhondt()
    const scores = regions[i].election.scores
    for (let j = 0; j < scores.length; j++) {
      const party = scores[j][0]
      if (!mandates[party.name]) {
        mandates[party.name] = 0
      }
      mandates[party.name] += dhont[j]
    }
  }
  return mandates
}
