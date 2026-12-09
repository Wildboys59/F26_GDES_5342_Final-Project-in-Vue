<script setup>
import { RouterView } from 'vue-router'
import NavTop from '@/views/NavTop.vue'
</script>

<template>
  <div class="website">
    <nav-top />
    <router-view />
  </div>
</template>

<style scoped>
.website {
  width: 100%;
  margin: 0 auto;
}
</style>