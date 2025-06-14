import * as Euro from './europarty'

export class Party {
  name: string
  description: string
  color: string
  europarty: Euro.Europarty | Euro.Europarty[]
  leftism: number // 1 = left, 0 = right

  constructor(
    name: string,
    description: string,
    color: string,
    europarty: Euro.Europarty | Euro.Europarty[],
    leftism = 0
  ) {
    this.name = name
    this.description = description
    this.color = color
    this.europarty = europarty
    this.leftism = leftism
  }
}
