<script setup>
import NewHistoryData from "@/data/NewHistoryData.js";
import MainTemplate from "@/views/templates/MainTemplate.vue";

</script>

<template>
  <MainTemplate>

    <h1>Knicks History</h1>

    <div class="history-item" v-for="item in NewHistoryData">
      <img class="history-img" :src="item.img"/>
      <h1 v-text="item.Decades"/>
      <h2 v-text="item.Subtitle"/>
      <p v-text="item.Description"/>
    </div>

  </MainTemplate>
</template>

<style scoped>

p {
  text-align: justify;
  font-family: Roboto Mono, Menlo, Consolas, monospace;
}

h1, h2, h3 {
  font-family: Georgia sans, serif;
}

h1 /*Big header*/
{
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: .5rem;
  margin-top: .5rem;
  color: var(--Knicksorgange);
}

h2 /*Subtitle*/
{
  font-size: 2rem;
  margin-top: -.5rem;
  margin-bottom: 0.3rem;
  text-transform: uppercase;
  font-weight: 200;
  color: var(--Knicksorgange);
}

.history-item {
  gap: 5rem;
}

img {
  display: block;
  max-width: 100%;
  height: 400px;
}

/*History-photo*/
@media screen and (width < 700px) {
  .history-item {
    flex-direction: column;
  }

  .history-img {
    width: 100%;
    max-width: 900px;
    height: auto;
    display: block;
    margin: 0 auto;
  }
}
</style>