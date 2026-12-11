<script setup>
import mainTemplate from "@/views/templates/MainTemplate.vue";
import { ref } from "vue";

import newsThumbnail from "@/assets/Justin-Photos/Knicks-News.jpg"

const newsItems = ref([
  {
    id: 1,
    title: "Knicks vs Pacers Game Notes | November 22. 2026",
    image: newsThumbnail,
  },
  {
    id: 2,
    title: "Knicks vs Trail Blazers Game Notes | November 21. 2026",
    image: newsThumbnail
  },
  {
    id: 3,
    title: "Knicks vs Timberwolves Game Notes | November 19. 2026",
    image: newsThumbnail
  },
  {
    id: 4,
    title: "Knicks vs Raptors Game Notes | November 17. 2026",
    image: newsThumbnail
  },
  {
    id: 5,
    title: "Knicks vs Raptors Game Notes | November 15. 2026",
    image: newsThumbnail
  },
  {
    id: 6,
    title: "Knicks vs Cavaliers Game Notes | November 11. 2026",
    image: newsThumbnail
  }
]);
</script>

<template>
  <main-template>
    <div class="news-container">
      <h1>NEWS</h1>

      <div class="news-flex">
        <div
            v-for="item in newsItems"
            :key="item.id"
            class="news-card"
        >
          <img :src="item.image" :alt="item.title" class="news-img" />
          <h2 class="news-title">{{ item.title }}</h2>
        </div>
      </div>
    </div>
  </main-template>
</template>

<style scoped>

</style>