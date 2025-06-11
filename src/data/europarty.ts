export class Europarty {
  name: string
  description: string
  color: string
  constructor(name: string, description: string, color: string) {
    this.name = name
    this.description = description
    this.color = color
  }
}

export const EPP = new Europarty('EPP', 'Center-right', '#3399FE')

export const SD = new Europarty('S&D', 'Center-left', '#FE0000')

export const RE = new Europarty('RE', 'Centrist', '#FED501')

export const G = new Europarty('Greens/EFA', 'Green and progressive', '#009900')

export const ECR = new Europarty('ECR', 'Conservative', '#0000FE')

export const PfE = new Europarty('PfE', 'Right-wing populist', '#000000')

export const ESN = new Europarty('ESN', 'Far-right', '#FFA500')

export const GUE = new Europarty('GUE/NGL', 'Left-wing', '#990100')
