<template>
  <div class="score-container">
    <div class="score">
      <div
        class="bar"
        :style="{
          background: color,
          width: w + 'px',
        }"
      />
      <span class="scorediv" v-html="score + '%'" />
    </div>
    <!-- <div class="scorediv" v-html="'(' + mandates + ')'"></div> -->
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    w: Number,
    color: String,
    score: Number,
    mandates: Number,
  },
})
</script>

<style lang="scss" scoped>
.score {
  font-size: 1.2em;
  color: #000;
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar {
  height: 15px;
  border-radius: 10px;
  margin-left: 20px;

  @media (max-width: 800px) {
    height: 8px;
  }
}

.scorediv {
  display: inline-block;
  width: 50px;
  @media (max-width: 800px) {
    font-size: 0.7em;
  }
}

.score-container {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
</style>
