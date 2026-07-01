<template lang="pug"> 
  .words.mb-3(v-show="!isWin")
    span(
      v-for="word in randomWords"
      v-text="word"
      )
</template>

<style lang="sass">
@use "../../sass/_functions" as *;
@use "../../sass/_global-rules" as *;
@use "../../sass/_grid-system" as *;
@use "../../sass/_mixins" as *;
@use "../../sass/_variables" as *;

.words
  width: 80%
  background-color: #111
  padding: 20px
  color: black
  text-align: center
  @include prefixer(border-radius, 10px,(webkit moz ms o))
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr))
  gap: 10px
  overflow: hidden

  @include breakPoints(small)
    width: 100%

  @include breakPoints(mobile)
    width: 100%

  span
    background-color: #00bcd4
    color: white
    padding: 12px 8px
    text-align: center
    font-weight: 600
    border-radius: 8px
    cursor: default
    user-select: none
    transition: transform 0.2s ease, box-shadow 0.2s ease

    &:hover
      transform: scale(1.05)
      box-shadow: 0 6px 15px rgba(0, 188, 212, 0.4)
</style>

<script setup lang="ts">
import { useSpeedTestGame } from "@/components/useSpeedTestGame";

const { randomWords, statusText, isWin } = useSpeedTestGame();
</script>
