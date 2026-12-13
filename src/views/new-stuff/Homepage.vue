<script setup>

import MainTemplate from "@/views/templates/MainTemplate.vue";

</script>

<template>
  <MainTemplate>
    <h1>WELCOME TO THE GARDEN</h1>

    <section class="hero-grid">

      <div class="featured-image">
        <img
            src="../../assets/knicks-championship.jpeg"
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
  font-size: 24px;
  margin: 0 0 40px;
}

.hero-grid {
  display: flex;

  gap: 15px;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.featured-image {
  width: 63%;
  height: 270px;
  background-color: #0c395b;
}

.game-panels {
  width: 37%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.game-card {
  height: 129px;
  background-color: #0c395b;
  border-radius: 5px;
  padding: 10px;
}

.game-card h2 {
  font-size: 14px;
  margin: 0 0 3px;
}

.game-card h3 {
  color: #f48328;
  font-size: 12px;
  margin: 0 0 2px;
}

.game-card h4 {
  font-size: 12px;
  margin: 0 0 5px;
}

.game-card p {
  font-size: 9px;
  margin: 4px 0;
}

.score {
  display: flex;
  justify-content: space-between;
  background-color: white;
  color: #086db5;
  padding: 5px 8px;
  width: 100%;
  font-size: 12px;
  font-weight: bold;
}

.schedule-button {
  display: inline-block;
  background-color: #f48328;
  color: white;
  padding: 5px 8px;
  font-size: 9px;
}

.explore {
  margin-top: 90px;
  padding: 20px;
}

.explore h2 {
  font-size: 16px;
  margin-bottom: 24px;
}

.explore-grid {
  display: flex;

  flex-direction: row;
  gap: 13px;
}

.explore-card {
  width: 33%;
  background-color: white;
  color: #086db5;
  min-height: 70px;
  padding: 10px;
}

.explore-card h3 {
  font-size: 14px;
  margin: 0 0 5px;
}

.explore-card p {
  font-size: 9px;
  margin: 0;
}
@media screen and (max-width: 700px) {
  .hero-grid {
    flex-direction: column;
  }

  .featured-image, .game-panels {
    width: 100%;
  }

  .explore-grid {
    flex-direction: column;
  }

  .explore-card {
    width: 100%;
  }
}
</style>