<script setup>
import InnerLayouts from "@/Views/Layouts/Inner-Layouts.vue";
import HistoryNav from "@/Views/Knicks-History/HistoryNav.vue";

</script>

<template>

    <p>Faculty page</p>

    <InnerLayouts>
      <template>
        <History-nav/>
      </template>

      <template>
        This could be all the content for Mr. Basso
        <router-view/>
      </template>

    </InnerLayouts>

</template>

<style scoped>

</style>