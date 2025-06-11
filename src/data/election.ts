import * as P from './party'
import { Region } from './region'

export class Election {
  scores: [P.Party, number][]

  constructor(scores: number[]) {
    this.scores = scores.map((score, index) => [P.Parties[index], score])
  }

  GetMaxScore(): number {
    return Math.max(...this.scores.map(([_, score]) => score))
  }

  GetMaxColor(): string {
    const maxScore = this.GetMaxScore()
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

export const MaxOf = (regions: Region[], party: P.Party): number => {
  let max = 0

  for (const region of regions) {
    const score = region.election.scores.find(([p]) => p === party)
    if (score && score[1] > max) {
      max = score[1]
    }
  }

  return max
}
