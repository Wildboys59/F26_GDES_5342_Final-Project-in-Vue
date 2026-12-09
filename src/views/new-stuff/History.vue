<script setup>
import NewHistoryData from "@/data/NewHistoryData.js";
</script>

<template>
  <h1>This is the Knicks History</h1>

  <div class="history-item" v-for="item in NewHistoryData">
    <h1 v-text="item.Decades"/>
    <h2 v-text="item.Subtitle"/>
  </div>
</template>

<style scoped>
h1 {
  text-decoration: underline;
}
</style>