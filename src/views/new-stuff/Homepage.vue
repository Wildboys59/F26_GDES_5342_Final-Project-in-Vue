<script setup>

import MainTemplate from "@/views/templates/MainTemplate.vue";

</script>

<template>
  <MainTemplate>
    <h1>WELCOME TO THE GARDEN</h1>

    <section class="hero-grid">

      <div class="featured-image">
        <img
            src="@/assets/knicks-championship.jpeg"
            alt="New York Knicks celebrating their championship"
        />
      </div>

      <div class="game-panels">

        <section class="game-card">
          <h2>LATEST GAME</h2>
          <h3>KNICKS WIN!</h3>

          <div class="score">
            <span>IND</span>
            <span>106 – 113</span>
            <span>NYK</span>
          </div>

          <p>NOVEMBER 22 • FINAL</p>
        </section>

        <section class="game-card">
          <h2>UP NEXT</h2>
          <h3>CLEVELAND CAVALIERS</h3>
          <h4>VS. NEW YORK KNICKS</h4>

          <p>NOV 25 • 7:30 PM ET</p>
          <p>MADISON SQUARE GARDEN</p>

          <router-link
              class="schedule-button"
              to="/schedule"
          >
            VIEW SCHEDULE →
          </router-link>
        </section>

      </div>
    </section>

    <section class="explore">
      <h2>EXPLORE THE KNICKS</h2>

      <div class="explore-grid">

        <router-link class="explore-card" to="/roster">
          <h3>ROSTER</h3>
          <p>EXPLORE →</p>
        </router-link>

        <router-link class="explore-card" to="/stats">
          <h3>STATS</h3>
          <p>EXPLORE →</p>
        </router-link>

        <router-link class="explore-card" to="/history">
          <h3>HISTORY</h3>
          <p>EXPLORE →</p>
        </router-link>

      </div>
    </section>
  </MainTemplate>
</template>

<style scoped>
h1 {
  color: #f48328;
  font-size: 28px;
  margin: 0 0 20px;
}

.hero-grid {
  display: flex;
  gap: 20px;
}
.featured-image {
  width: 60%;
  background-color: #0c395b;
  display: flex;
  align-items: center;
}
.featured-image img {
  width: 100%;
  display: block;
}
.game-panels {
  width: 40%;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.game-card {
  background-color: #0c395b;
  border-radius: 6px;
  padding: 18px;
  flex: 1;
}
.game-card h2, .explore h2 {
  font-size: 20px;
  margin: 0 0 12px;
}
.game-card h3 {
  color: #f48328;
  font-size: 17px;
  margin: 0 0 8px;
}
.game-card h4, .game-card p {
  font-size: 14px;
  margin: 6px 0;
}
.score {
  display: flex;
  justify-content: space-between;
  background-color: white;
  color: #086db5;
  padding: 10px;
  font-size: 18px;
  font-weight: bold;
}
.schedule-button {
  display: inline-block;
  background-color: #f48328;
  color: #0c395b;
  padding: 9px 12px;
  margin-top: 8px;
  font-size: 13px;
}
.explore {
  margin-top: 30px;
}
.explore-grid {
  display: flex;
  gap: 15px;
}
.explore-card {
  flex: 1;
  background-color: white;
  color: #086db5;
  padding: 20px;
  border-radius: 6px;
  text-decoration: none;
}
.explore-card h3 {
  font-size: 18px;
  margin: 0 0 10px;
}
.explore-card p {
  font-size: 13px;
  margin: 0;
}
@media screen and (max-width: 800px) {
  .hero-grid, .explore-grid {
    flex-direction: column;
  }
  .featured-image, .game-panels {
    width: 100%;
  }
}
</style>
