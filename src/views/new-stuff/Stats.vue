<script setup>
import StatsData from "@/data/StatsData.js";
import MainTemplate from "@/views/templates/MainTemplate.vue";
import BoxStats from "@/components/player/BoxStats.vue";

</script>

<template>
  <main-template>
    <div>
      <h1>Season Stats </h1>
    </div>

    <div v-for="item in StatsData" class="stats-item">
      <img class="stats-img" :src="item.img" :alt="item.img"/>

      <div class="stats-box-score">
        <div class="player-info">
          <h1>{{ item.name }}</h1>
          <h1>{{ item.position }}</h1>
        </div>

        <div class="stats-item-list">
          <box-stats :value="item.gp" label="GP"/>
          <div class="pipe"/>
          <box-stats :value="item.ppg" label="PPG"/>
          <div class="pipe"/>
          <box-stats :value="item.apg" label="APG"/>
          <div class="pipe"/>
          <box-stats :value="item.rpg" label="RPG"/>
        </div>
      </div>
    </div>
  </main-template>
</template>

<style scoped>
/* Mobile first */
p {
  text-align: justify;
  font-family: Roboto Mono, Menlo, Consolas, monospace;
}

.stats-item {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 16px;
  border: 3px solid yellow;

  .stats-img {
    display: flex;
    margin: 0 10px 35px 10px;
    max-width: 500px;
    //height: 500px;
    flex-direction: column;
    background-color: var(--Knicksdarkblue);
    padding: 12px;
    border-radius: 6px;
    //flex: 1;
  }

  .stats-box-score {
    color: var(--Knicksdarkblue);
    display: flex;
    flex-direction: column;
    width: 100%;

    .player-info {
      font-size: 5rem;
      font-weight: 700;
      padding: 10px;
      //background-color: var(--Knicksdarkblue);
      //flex-direction: column;
      border: 1px dotted red;
    }

    .stats-item-list {
      background-color: white;
      gap: 2rem;
      display: flex;
      justify-content: space-between;
      //align-items: flex-start;
      border-radius: 5px;
      padding: 1rem;
      //width: 100%;

      div.pipe {
        background-color: var(--Knicksdarkblue);
        width: 4px;
        border: 1px solid black;
        min-height: 100%;
      }
    }
  }
}


/*Stats-photo*/
@media screen and (width > 1100px) {
  .stats-item {
    flex-direction: row;
  }

  .stats-img {
    //width: 100%;
    //max-width: 900px;
    //height: auto;
    //display: block;
    //margin: 0 auto;
    //float: left;
  }
}
</style>