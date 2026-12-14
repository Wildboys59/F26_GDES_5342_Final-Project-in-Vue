<script setup>
import StatsData from "@/data/StatsData.js";
import MainTemplate from "@/views/templates/MainTemplate.vue";

</script>

<template>
  <main-template>
    <div>
    <h1>Season Stats </h1>
    </div>

    <div class="Stats-item"/>
    <div
        v-for="item in StatsData">
    <img class="stats-img" :src="item.img" :alt="item.img"/>
      <div class="player-info">
      <h1>{{ item.name }}</h1>
      <h1>{{ item.position }}</h1>
      </div>

        <p class="stats-item-list">
          <span>{{item.gp}}</span>
          <span>{{ item.ppg }}</span>
          <span>{{ item.apg }}</span>
          <span>{{ item.rpg }}</span>
        </p>
    </div>
  </main-template>
</template>

<style scoped>

p {
  text-align: justify;
  font-family: Roboto Mono, Menlo, Consolas, monospace;
}

.player-info {
  font-size: 5rem;
  font-weight: 700;
  padding: 10px;
  background-color: #0c395b;
  flex-direction: column;
}

.Stats-item {
  display: flex;
  gap: 24px;
 margin: 16px;

}

.stats-img {
  display: flex;
  margin: 0 10px 35px 10px;
  max-width: 500px;
  height: 500px;
  flex-direction: column;
  background-color: #0c395b;
  padding: 12px;
  border-radius: 6px;
}

.stats-item-list {
  gap: 5rem;
  display: flex;
  align-items: flex-start;
  border-radius: 5px;
}

/*Stats-photo*/
@media screen and (width < 700px) {

  .Stats-item- {
    flex-direction: column;
  }

  .stats-img {
    width: 100%;
    max-width: 900px;
    height: auto;
    display: block;
    margin: 0 auto;
    float: left;
  }
}
</style>