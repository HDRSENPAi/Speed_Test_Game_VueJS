<template lang="pug"> 
  p.levels You Are Playing On 
    select(v-model="level")
      option(value="easy") Easy
      option(value="normal") Normal
      option(value="hard") Hard
    | Level & You Have #[span ( {{ timeLeft }} )] Seconds To Type The Word 
</template>

<style lang="sass">
@use "../../sass/_functions" as *;
@use "../../sass/_global-rules" as *;
@use "../../sass/_grid-system" as *;
@use "../../sass/_mixins" as *;
@use "../../sass/_variables" as *;

.levels
  background-color: #111
  padding: 10px
  @include prefixer(border-radius, 10px,(webkit moz ms o))
  width: 80%
  text-align: center

  @include breakPoints(small)
    width: 100%

  @include breakPoints(mobile)
    width: 100%

  select
    margin-inline: 5px
    background-color: #111
    color: white
    padding: 5px
    border: 2px solid #009688
    @include prefixer(border-radius, 5px,(webkit moz ms o))
    cursor: pointer

  span
    color: #009688
</style>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useSpeedTestGame } from "@/components/useSpeedTestGame";

const { level, timeLeft, setCurrentLevel } = useSpeedTestGame();

watch(level, (newLevel) => {
  setCurrentLevel(newLevel);
  localStorage.setItem("speedTestLevel", newLevel);
});

if (localStorage.getItem("speedTestLevel")) {
  level.value = localStorage.getItem("speedTestLevel") as
    | "easy"
    | "normal"
    | "hard";
}
</script>
