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
.news-container {
  padding: 20px 20px 30px 20px;
}

h1 {
  text-align: center;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 48px;
  font-weight: bold;
  color: white;
}

/* Mobile */
.news-flex {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 20px;
  max-width: 1100px;
  margin: 0 auto;
}

.news-card {
  width: 100%;
  margin-bottom: 40px;
  font-family: Arial, Helvetica, sans-serif;
}

.news-img {
  width: 100%;
  display: block;
}

.news-title {
  font-size: 14px;
  font-weight: bold;
  text-align: center;
  margin: 12px 0 8px 0;
  color: white;
}

/* Desktop */
@media screen and (width >= 700px) {
  .news-container {
    padding: 20px 40px 60px 40px;
  }

  h1 {
    font-size: 48px;
  }

  .news-flex {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .news-card {
    width: 28%;
    margin-bottom: 50px;
  }
}
</style>