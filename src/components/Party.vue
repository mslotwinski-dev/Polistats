<template>
  <div class="party">
    <div>
      <div class="flex">
        <div class="icon" :style="{ color: party.color }">
          <ic icon="heart" />
        </div>

        <div>
          <div class="name" v-html="party.name" />

          <div class="description" v-html="party.description" />
        </div>
      </div>

      <!-- <div
            class="europarty"
            v-if="singleparty(party.europarty)"
            :style="{ background: party.europarty.color }"
            v-html="party.europarty.name"
          />
          <div v-else>
            <span v-for="(europarty, index) in party.europarty" :key="index">
              <div
                class="europarty"
                :style="{ background: europarty.color }"
                v-html="europarty.name"
              />
              <span v-if="index < party.europarty.length - 1"> + </span>
            </span>
          </div> -->
    </div>
    <Score :w="w" :color="party.color" :score="score" :mandates="mandates" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Score from '@/components/Score.vue'

export default defineComponent({
  props: {
    party: Object,
    w: Number,
    score: Number,
    mandates: Number,
  },
  components: {
    Score,
  },
  methods: {},
})
</script>

<style lang="scss" scoped>
.party {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  max-width: 800px;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #ccc;
  margin: auto;
  .name {
    font-weight: bold;
    color: #333;
    width: 250px;
    @media (max-width: 800px) {
      font-size: 0.9em;
    }
  }

  .description {
    color: #666;
    font-size: 0.9em;

    @media (max-width: 800px) {
      font-size: 0.7em;
    }
  }
}

.flex {
  display: flex;
  gap: 10px;
  align-items: center;

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;

    @media (max-width: 800px) {
      font-size: 22px;
    }
  }
}
</style>
