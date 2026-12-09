<script setup>

import InnerLayout from "@/views/layouts/Inner-Layout.vue";
import HistoryCard from "@/views/Knicks-History/HistoryCard.vue";
import HistoryNav from "@/views/Knicks-History/HistoryNav.vue";
</script>

<template>

  <inner-layout>

    <p>History page</p>

    <template #top>
      <HistoryNav/>
    </template>

    <template #bottom>
      ikd
      <HistoryCard/>
    </template>

    <template #right-side>
      Paragraphs
      <router-view/>
    </template>

  </inner-layout>

</template>

<style scoped>

</style>