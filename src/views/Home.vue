<template>
  <div class="container">
    <div class="map">
      <svg
        id="wrapper"
        viewBox="0 0 700 600"
        preserveAspectRatio="xMinYMin"
        height="600"
        width="700"
      >
        <g
          id="map-group"
          transform="matrix(5.3505574,0,0,5.3505574,-3180.2367,-1796.3162)"
        >
          <svg
            id="map"
            width="976.92999"
            height="756.42999"
            viewBox="0 0 976.93 756.43"
            preserveAspectRatio="xMinYMin"
          >
            <path
              :key="region.id"
              v-for="region in regions"
              :id="region.id"
              :d="region.d"
              @click=";(currentRegion = region.id), (partymode = false)"
              :style="{
                fill: partymode ? currentParty.color : region.GetColor(),
                filter: partymode
                  ? `opacity(${
                      region.Popularity(currentParty) /
                      MaxOf(regions, currentParty)
                    })`
                  : '',
              }"
            />
          </svg>
        </g>
      </svg>
    </div>
    <div>
      <div
        class="fullpoland"
        @click=";(partymode = false), (currentRegion = 'PL0')"
      >
        Wyniki ogólnopolskie
      </div>

      <div v-html="GetCurrentElections().Fix()" v-if="debug" />
      <Party
        :key="party"
        v-for="([party, score], index) in GetCurrentElections().scores.sort(
          (a, b) => b[1] - a[1]
        )"
        @click="
          ;(currentParty = party), (currentRegion = 'PL0'), (partymode = true)
        "
        :party="party"
        :w="(400 * score) / GetCurrentElections().GetMaxScore()"
        :score="score"
        :mandates="GetMandates()[index]"
      />
    </div>
  </div>
  <Chart :mandates="GlobalMandates()" :results="PolElec" />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Chart from '@/components/Chart.vue'
import Party from '@/components/Party.vue'
import '@/data/static/results'

import { Election, MaxOf, SumMandates } from '@/data/scripts/election'
import { Europarty } from '@/data/scripts/europarty'
import { regions, Results } from '@/data/scripts/region'
import { map } from '@/data/scripts/map'

export default defineComponent({
  data() {
    return {
      // PolElec: new Election([27.4, 24.1, 12.7, 11.6, 7.7, 7.1, 5.5, 2.6, 1.3]),
      PolElec: Results(regions),
      map,
      regions,
      currentRegion: 'PL0',
      Election,
      currentParty: Results(regions).scores[0][0],
      partymode: false,
      debug: false,
    }
  },
  components: {
    Party,
    Chart,
  },
  methods: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    singleparty(europarty: any) {
      return europarty instanceof Europarty
    },
    Results,
    GetName(): string {
      if (this.currentRegion == 'PL0') return 'Polska'
      if (this.currentRegion == 'PL17') return 'Warszawa'
      else
        return (
          'Województwo ' +
          this.regions
            .find((r) => r.id == this.currentRegion)!
            .name.toLowerCase()
        )
    },
    GetCurrentElections() {
      if (this.currentRegion == 'PL0') return this.PolElec
      else return this.regions.find((r) => r.id == this.currentRegion)!.election
    },
    MaxOf,
    SumMandates,
    GlobalMandates() {
      const suma = SumMandates(this.regions)
      const sortedmandates = []

      for (let i = 0; i < this.PolElec.scores.length; i++) {
        const name = this.PolElec.scores[i][0].name
        sortedmandates[i] = suma[name]
      }
      return sortedmandates
    },
    GetMandates() {
      if (this.currentRegion == 'PL0') return this.GlobalMandates()
      else return this.regions.find((r) => r.id == this.currentRegion)!.Dhondt()
    },
  },
  mounted() {
    document.title = 'PoliStats'
  },
})
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex-wrap: wrap;
}

.map svg {
  fill: gray;
  @media (max-width: 800px) {
    width: 300px;
    height: auto;
  }
}

path {
  transition: 0.2s all;

  &:hover {
    filter: brightness(1.2) saturate(1.2);
  }
}

.europarty {
  font-size: 0.9em;
  color: #fff;

  display: inline-block;

  padding: 5px 10px;
  border-radius: 10px;
}

.fullpoland {
  cursor: pointer;
  padding: 10px;
  background: $dark;
  color: $light;
  border-radius: 10px;
  display: inline-block;
  margin-bottom: 20px;

  margin-left: 10px;

  @media (max-width: 800px) {
    font-size: 15px;
  }
}
</style>
