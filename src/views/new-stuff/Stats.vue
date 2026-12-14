<script setup>
import StatsData from "@/data/StatsData.js";
import MainTemplate from "@/views/templates/MainTemplate.vue";

</script>

<template>
  <main-template>
    <h1>This is our stats page</h1>

    <div class="Stats-item" v-for="item in StatsData">

      <img class="stats-img" :src="item.img"/>
      <h1 v-text="item.name"/>
      <h1 v-text="item.position"/>
      <h2 v-text="item.description"/>
      <h3 v-text="item.gp"/>
      <h3 v-text="item.ppg"/>
      <h3 v-text="item.apg"/>
      <h3 v-text="item.rpg"/>
    </div>

  </main-template>
</template>

<style scoped>

p {
  text-align: justify;
  font-family: Roboto Mono, Menlo, Consolas, monospace;
}

h1, h2, h3 {
  font-family: Georgia sans, serif;
}

h1 /*name & position*/
{
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: .5rem;
  margin-top: .5rem;
  color: white;
}

h2 /*description*/
{
  font-size: 2rem;
  margin-bottom: 0.3rem;
  text-transform: uppercase;
  font-weight: 200;
  color: white;
}

h3 /*stats*/
{
  font-size: 1.5rem;
  margin-bottom: 0.3rem;
  text-transform: uppercase;
  font-weight: 200;
  color: white;
}

.Stats-item {
  gap: 5rem;
}

img {
  display: block;
  margin: 0 10px 10px 0;
  max-width: 500px;
  height: 500px;
}

/*Stats-photo*/
@media screen and (width < 700px) {
  .stats-item- {
    flex-direction: column;
  }

  .stats-img {
    width: 100%;
    max-width: 900px;
    height: auto;
    display: block;
    margin: 0 auto;
  }
}
</style>