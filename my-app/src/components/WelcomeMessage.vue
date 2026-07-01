<template lang="pug">
  .welcome-message 
    h2 Welcome to Vue js course
    p We are elzero web school
</template>

<style lang="sass" scoped>
h2
  font-size: 40px
</style>

<script lang="ts" setup>
const name: string = "Welcome Message";
console.log(name);
</script>
