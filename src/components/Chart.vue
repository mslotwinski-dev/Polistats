<template>
  <div class="flex">
    <div class="parties">
      <div class="big">Symulacja mandatów</div>
      <div class="party" v-for="party in data" :key="party.name">
        <div class="header">
          <div class="icon" :style="{ color: party.color }">
            <ic icon="heart" />
          </div>
          <div class="name" v-html="party.name" />
        </div>

        <div
          class="mandates"
          v-html="
            this.results.scores
              .map((score, i) => ({
                seats: this.mandates[i],
                color: score[0].color,
                name: score[0].name,
              }))
              .find((p) => p.name === party.name).seats + ' mandatów'
          "
        />
      </div>
    </div>
    <div class="chart">
      <svg id="pchart" width="100%" viewBox="0 0 800 450" />
      <div class="seats" v-html="hoveredParty?.seats" />
    </div>
    <!-- <div class="party" v-else>Najedź na partię aby odczytać wyniki</div> -->
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Party } from '@/data/scripts/party'

export default defineComponent({
  props: {
    mandates: {
      type: Array,
      required: true,
    },
    results: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      data: this.results.scores.map((score: [Party, number], i: number) => ({
        seats: this.mandates[i],
        color: score[0].color,
        name: score[0].name,
        leftism: score[0].leftism,
      })),
      hoveredParty: null,
    }
  },
  mounted() {
    this.drawChart()
  },
  watch: {
    mandates: {
      handler: 'drawChart',
      deep: true,
    },
    results: {
      handler: 'drawChart',
      deep: true,
    },
  },
  methods: {
    drawChart() {
      const svg = document.getElementById('pchart')
      if (!svg) return
      svg.innerHTML = ''

      const totalSeats = this.data.reduce(
        (sum: number, p: { seats: number }) => sum + p.seats,
        0
      )
      if (totalSeats === 0) return

      const centerX = 400
      const centerY = 380
      const rowCount = 11
      const rowGap = 25
      const seatRadius = 6.5
      const numSections = 5
      const gapAngle = 0.08

      const radii = Array.from({ length: rowCount }, (_, i) => 90 + i * rowGap)
      const arcLengths = radii.map((r) => Math.PI * r)
      const totalLength = arcLengths.reduce((a, b) => a + b, 0)

      let seatDistribution = arcLengths.map((len) =>
        Math.round((len / totalLength) * totalSeats)
      )

      const diff = totalSeats - seatDistribution.reduce((a, b) => a + b, 0)
      if (seatDistribution.length > 0) {
        seatDistribution[seatDistribution.length - 1] += diff
      }

      const seatPositions = []
      for (let row = 0; row < rowCount; row++) {
        const radius = radii[row]
        const seatsInRow = seatDistribution[row]
        const angleStep = seatsInRow > 1 ? Math.PI / (seatsInRow - 1) : 0

        for (let i = 0; i < seatsInRow; i++) {
          const angle = seatsInRow > 1 ? Math.PI - i * angleStep : Math.PI / 2
          seatPositions.push({ x: 0, y: 0, angle, radius })
        }
      }

      seatPositions.sort((a, b) => b.angle - a.angle)

      const numGaps = numSections - 1
      const aisleAngles = Array.from(
        { length: numGaps },
        (_, i) => Math.PI - (Math.PI * (i + 1)) / numSections
      )

      seatPositions.forEach((seat) => {
        let angleOffset = 0
        aisleAngles.forEach((aisleAngle) => {
          if (seat.angle < aisleAngle) {
            angleOffset += gapAngle
          }
        })

        const newAngle = seat.angle - angleOffset

        seat.x =
          centerX +
          seat.radius * Math.cos(newAngle + ((numSections - 1) * gapAngle) / 2)
        seat.y =
          centerY -
          seat.radius * Math.sin(newAngle + ((numSections - 1) * gapAngle) / 2)
      })

      let seatIndex = 0

      const sorteddata = [...this.data].sort(
        (a: Party, b: Party) => b.leftism - a.leftism
      )
      for (const party of sorteddata) {
        for (let i = 0; i < party.seats; i++) {
          if (seatIndex >= seatPositions.length) break

          const { x, y } = seatPositions[seatIndex]
          const circle = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'circle'
          )
          circle.setAttribute('cx', String(x))
          circle.setAttribute('cy', String(y))
          circle.setAttribute('r', String(seatRadius))
          circle.setAttribute('fill', party.color)

          circle.addEventListener('mouseenter', () => {
            this.hoveredParty = party
          })
          circle.addEventListener('mouseleave', () => {
            this.hoveredParty = null
          })

          svg.appendChild(circle)
          seatIndex++
        }
      }
    },
  },
})
</script>

<style scoped>
.flex {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  margin: auto;
}

.party {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.header {
  display: flex;
  font-size: 18px;
  gap: 10px;
  font-weight: 500;
}

.parties {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.chart {
  width: 800px;
}

.seats {
  display: flex;
  position: absolute;
  bottom: 15%;
  width: 100%;
  font-size: 30px;
  justify-content: center;
  z-index: -1;
}

.big {
  font-size: 20px;
  font-weight: 500;
  text-align: center;
  margin: 20px;
}
</style>
