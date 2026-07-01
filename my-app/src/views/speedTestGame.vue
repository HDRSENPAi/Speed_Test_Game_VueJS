<template lang="pug"> 
  .speedTestGame
    Head
    .container.mt-4
      Levels
      button.mb-2(@click="startGame" v-show="showStartBtn") Start PLaying
      .the-word(v-text="theWord" :key="theWord")
      .retry.mt-2.mb-3(@click="startGame" v-show="retry") Retry
      input.mb-3(v-model="inputWord" v-show="input" ref="inputRef" :disabled="retry" type="text" placeholder="Type The Word Here...")
      Words
      Details
</template>

<style lang="sass">
@use "../sass/_functions" as *;
@use "../sass/_global-rules" as *;
@use "../sass/_grid-system" as *;
@use "../sass/_mixins" as *;
@use "../sass/_variables" as *;

body
  background-color: #333 !important

.speedTestGame
  @include box(100%, fit-content)
  width: 100%
  display: block
  color: white

  @include breakPoints(large)
    height: 125vh
  @include breakPoints(medium)
    height: 125vh

  .container
    @include flex-center
    flex-direction: column

    .the-word
      font-size: 30px
      font-weight: bold
      margin-bottom: 15px
      color: #2196f3
      animation: wordFade 0.4s ease

      @include keyF(wordFade)
        from
          opacity: 0
          transform: translateY(-10px) scale(0.95)
        to
          opacity: 1
          transform: translateY(0) scale(1)

    button
      border: none
      background-color: #009688
      color: white
      width: 80%
      padding: 15px
      font-weight: bold
      @include prefixer(border-radius, 10px,(webkit moz ms o))
      @include btnOpacity
      cursor: pointer
      transition: all 0.3s ease

      @include breakPoints(mobile)
        width: 100%

      &:hover
        box-shadow: 0 10px 20px rgba(0, 150, 136, 0.6)

    input
      width: 80%
      max-width: 400px
      padding: 15px
      font-size: 16px
      border-radius: 12px
      border: 3px solid #00bcd4
      background-color: #111
      color: white
      outline: none
      transition: all 0.3s ease
      text-align: center

      @include breakPoints(small)
        width: 100%

      @include breakPoints(mobile)
        width: 100%

      &:focus
        box-shadow: 0 0 10px rgba(0, 188, 212, 0.7)
        border-color: #00bcd4

      &:disabled
        background-color: #222
        border-color: #555
        cursor: not-allowed
        opacity: 0.6

    .retry
      padding: 10px 20px
      display: inline-block
      background-color: #2196f3
      color: white
      font-weight: bold
      cursor: pointer
      @include prefixer(border-radius, 10px,(webkit moz ms o))
      @include btnOpacity
      transition: all 0.3s ease
      text-align: center
      width: 80%
      font-size: 25px

      @include breakPoints(small)
        width: 100%

      @include breakPoints(mobile)
        width: 100%

      &:hover
        box-shadow: 0 10px 20px rgba(0, 150, 136, 0.6)
</style>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useSpeedTestGame } from "@/components/useSpeedTestGame";

import Head from "./header/header.vue";
import Levels from "./levels/levels.vue";
import Words from "./words/words.vue";
import Details from "./footer/footer.vue";

const { inputWord, inputRef, theWord, retry, input, startGame, showStartBtn } =
  useSpeedTestGame();
</script>
