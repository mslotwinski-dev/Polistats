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

      <!-- <div v-html="GetCurrentElections().Fix()" /> -->
      <Party
        :key="party"
        v-for="[party, score] in GetCurrentElections().scores.sort(
          (a, b) => b[1] - a[1]
        )"
        @click="
          ;(currentParty = party), (currentRegion = 'PL0'), (partymode = true)
        "
        :party="party"
        :w="(400 * score) / GetCurrentElections().GetMaxScore()"
        :score="score"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Election, MaxOf } from '@/data/election'
import { Europarty } from '@/data/europarty'
import { map } from '@/data/map'
import { regions, Results } from '@/data/region'
import Party from '@/components/Party.vue'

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
    }
  },
  components: {
    Party,
  },
  methods: {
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

svg {
  fill: gray;
  @media (max-width: 800px) {
    width: 300px;
    height: auto;
  }
}

#PL17 {
  fill: #58c9de;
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
