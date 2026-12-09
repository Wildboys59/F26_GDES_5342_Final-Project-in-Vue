<script setup>

import MainTemplate from "@/views/templates/MainTemplate.vue";
import championshipPhoto from "@/assets/knicks-championship.jpeg";
</script>

<template>
  <main-template>
    <h1>WELCOME TO THE GARDEN</h1>

    <section class="hero-grid">

      <div class="featured-image">
        <img
            :src="championshipPhoto"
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

          <RouterLink
              class="schedule-button"
              to="/schedule"
          >
            VIEW SCHEDULE →
          </RouterLink>
        </section>

      </div>
    </section>

    <section class="explore">
      <h2>EXPLORE THE KNICKS</h2>

      <div class="explore-grid">

        <RouterLink class="explore-card" to="/roster">
          <h3>ROSTER</h3>
          <p>EXPLORE →</p>
        </RouterLink>

        <RouterLink class="explore-card" to="/stats">
          <h3>STATS</h3>
          <p>EXPLORE →</p>
        </RouterLink>

        <RouterLink class="explore-card" to="/history">
          <h3>HISTORY</h3>
          <p>EXPLORE →</p>
        </RouterLink>

      </div>
    </section>
  </main-template>
</template>

<style scoped>
.knicks-home {
  background-color: #0d6eaa;
  border: 16px solid #f48328;
  border-top: none;
  padding: 36px 4.5% 52px;
  color: white;
}

h1 {
  color: #f48328;
  font-size: 24px;
  margin: 0 0 40px;
  font-weight: bold;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.76fr 1fr;
  gap: 15px;
}

/* Championship photo */

.featured-image {
  background-color: #0c395b;
  aspect-ratio: 1.88;
  position: relative;
  overflow: hidden;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  display: block;
}

/* Game information panels */

.game-panels {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 15px;
}

.game-card {
  background-color: #0c395b;
  border-radius: 8px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.game-card h2 {
  color: white;
  font-size: 20px;
  font-weight: bold;
  margin: 0 0 12px;
}

.game-card h3 {
  color: #f48328;
  font-size: 22px;
  font-weight: bold;
  margin: 0 0 8px;
}

.game-card h4 {
  color: white;
  font-size: 18px;
  font-weight: bold;
  margin: 0 0 16px;
}

.game-card p {
  color: white;
  font-family: Georgia, serif;
  font-size: 13px;
  line-height: 1.5;
  margin: 4px 0;
}

/* Scoreboard */

.score {
  background-color: white;
  color: #086db5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  margin: 8px 0 12px;
  width: 100%;
  max-width: none;
  border-radius: 4px;
  font-size: 20px;
  font-weight: bold;
}

.score span {
  font-weight: bold;
}

.score span:nth-child(2) {
  font-size: 26px;
}

.score + p {
  text-align: center;
}

/* Schedule button */

.schedule-button {
  display: block;
  background-color: #f48328;
  color: white;
  padding: 12px 16px;
  margin-top: 16px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: bold;
  text-align: center;
  text-decoration: none;
  transition: background-color 0.2s;
}

.schedule-button:hover {
  background-color: white;
  color: #086db5;
}

/* Explore the Knicks */

.explore {
  margin-top: 90px;
  padding: 0 3%;
}

.explore h2 {
  font-size: 16px;
  font-weight: bold;
  margin: 0 0 24px;
}

.explore-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 13px;
}

.explore-card {
  display: block;
  background-color: white;
  color: #086db5;
  min-height: 70px;
  padding: 10px;
  text-decoration: none;
  transition: background-color 0.2s;
}

.explore-card h3 {
  font-size: 14px;
  font-weight: bold;
  margin: 0 0 5px;
}

.explore-card p {
  font-size: 9px;
  margin: 0;
}

.explore-card:hover {
  background-color: #f48328;
  color: white;
}

/* Mobile layout */

@media (max-width: 700px) {
  .knicks-home {
    padding: 25px 20px;
    border-width: 10px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
  }

  .featured-image {
    aspect-ratio: 1.5;
  }

  .game-panels {
    grid-template-rows: auto auto;
  }

  .game-card {
    padding: 18px;
  }

  .explore {
    margin-top: 40px;
    padding: 0;
  }

  .explore-grid {
    grid-template-columns: 1fr;
  }

  h1 {
    font-size: 22px;
    margin-bottom: 25px;
  }
}
</style>