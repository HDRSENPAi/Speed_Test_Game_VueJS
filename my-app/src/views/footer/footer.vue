<template lang="pug"> 
  .details
    p Time left #[span ( {{ timeLeft }} )] Seconds
    p.status(
      v-text="statusText"
      v-show="status"
      :style="{ color: isWin ? '#009688' : 'red' }"
    )
    p Score #[span ( {{ score }} )] from #[span ( {{ total }} )]
</template>

<style lang="sass">
@use "../../sass/_functions" as *;
@use "../../sass/_global-rules" as *;
@use "../../sass/_grid-system" as *;
@use "../../sass/_mixins" as *;
@use "../../sass/_variables" as *;

.details
  @include flex-between
  gap: 10px
  width: 80%
  text-align: center
  @include breakPoints(mobile)
    @include flex-direction(column)
    width: 100%
  @include breakPoints(small)
    @include flex-direction(column)
    width: 100%

  p
    width: 250px
    padding-inline: 15px
    font-size: 22px
    background-color: #111 !important
    @include prefixer(border-radius, 10px, (webkit moz ms o))
    padding: 10px

    @include breakPoints(small)
      width: 100%

    @include breakPoints(mobile)
      width: 100%

    span
      color: #009688

  .status
    font-size: 22px
    font-weight: bold
    background-color: #111
    color: red

    @include breakPoints(small)
      width: 100%

    @include breakPoints(mobile)
      width: 100%

    &.you-win
      color: #009688
</style>

<script setup lang="ts">
import { useSpeedTestGame } from "@/components/useSpeedTestGame";

const { total, score, statusText, timeLeft, status, isWin } =
  useSpeedTestGame();
</script>
