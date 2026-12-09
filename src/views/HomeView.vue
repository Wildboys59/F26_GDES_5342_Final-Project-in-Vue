<script setup>
import championshipPhoto from '../assets/knicks-championship.jpeg'
</script>

<template>
  <main class="knicks-home">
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
  </main>
</template>
