<template lang="pug"> 
  h1 Typing Speed Test Game
</template>

<style lang="sass">
@use "../../sass/_mixins" as *;

h1
  text-align: center
  padding: 20px
  background-color: #2196f3
  @include breakPoints(mobile)
    font-size: 32px !important
</style>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
</script>
