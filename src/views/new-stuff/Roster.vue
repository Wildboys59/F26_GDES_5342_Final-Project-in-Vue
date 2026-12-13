<script setup>
import MainTemplate from '@/views/templates/MainTemplate.vue';
</script>

<template>
  <MainTemplate>
    <h1>2026–27 NEW YORK KNICKS</h1>
    <h2>STARTING FIVE</h2>
    <div class="roster-grid">
      <div class="player">
        <h3>#11</h3>
        <h4>JALEN BRUNSON</h4>
        <p>GUARD</p>
        <img class="player-photo" src="@/assets/roster-photos/jalen-brunson.png" alt="Jalen Brunson">
      </div>
      <div class="player">
        <h3>#3</h3>
        <h4>JOSH HART</h4>
        <p>GUARD</p>
        <img class="player-photo" src="@/assets/roster-photos/josh-hart.png" alt="Josh Hart">
      </div>
      <div class="player">
        <h3>#25</h3>
        <h4>MIKAL BRIDGES</h4>
        <p>GUARD / FORWARD</p>
        <img class="player-photo" src="@/assets/roster-photos/mikal-bridges.png" alt="Mikal Bridges">
      </div>
      <div class="player">
        <h3>#8</h3>
        <h4>OG ANUNOBY</h4>
        <p>FORWARD / GUARD</p>
        <img class="player-photo" src="@/assets/roster-photos/og-anunoby.png" alt="OG Anunoby">
      </div>
      <div class="player">
        <h3>#32</h3>
        <h4>KARL-ANTHONY TOWNS</h4>
        <p>CENTER / FORWARD</p>
        <img class="player-photo" src="@/assets/roster-photos/karl-anthony-towns.png" alt="Karl-Anthony Towns">
      </div>
    </div>
  </MainTemplate>
</template>

<style scoped>
h1 {
  color: #f48328;
  font-size: 28px;
  margin: 0 0 20px;
}

h2 {
  font-size: 20px;
  margin: 0 0 20px;
}
.roster-grid {
  display: flex;
  gap: 12px;
}
.player {
  flex: 1;
  min-width: 0;
  background-color: #0c395b;
  border-radius: 6px;
  padding: 12px;
  display: flex;
  flex-direction: column;
}
.player h3 {
  color: #f48328;
  font-size: 24px;
  margin: 0 0 8px;
}
.player h4 {
  color: #f48328;
  font-size: 16px;
  min-height: 40px;
  margin: 0 0 5px;
}
.player p {
  color: white;
  font-size: 12px;
  margin: 0 0 12px;
}
.player-photo {
  background-color: #12659a;
  width: 100%;
  display: block;
  margin-top: auto;
}
@media screen and (max-width: 900px) {
  .roster-grid {
    flex-wrap: wrap;
  }
  .player {
    flex: auto;
    width: 30%;
  }
}
@media screen and (max-width: 550px) {
  .player {
    width: 100%;
  }
}
</style>
