<script setup>
const links = [
  {name: 'ROSTER', path: '/roster'},
  {name: 'HISTORY', path: '/history'},
  {name: 'STATS', path: '/stats'},
  {name: 'NEWS', path: '/news'},
  {name: 'STAFF', path: '/staff'},
  {name: 'SHOP', path: '/shop'},
  {name: 'SCHEDULE', path: '/schedule'},
]

const logoUrl = import.meta.env.BASE_URL + 'knicks-logo.png'
</script>

<template>
  <header class="header">
    <nav class="navbar">
      <router-link :to="{ name: 'home' }" class="logo">
        <img :src="logoUrl" alt="New York Knicks"/>
      </router-link>

      <div class="nav-links">
        <router-link :to="{ name: 'roster' }">Roster</router-link>
        <router-link :to="{ name: 'history' }">History</router-link>
        <router-link :to="{ name: 'stats' }">Stats</router-link>
        <router-link :to="{ name: 'news' }">News</router-link>
        <router-link :to="{ name: 'staff' }">Staff</router-link>
        <router-link :to="{ name: 'shop' }">Shop</router-link>
        <router-link :to="{ name: 'schedule' }">Schedule</router-link>
      </div>

      <router-link :to="{ name: 'settings' }" class="settings icon">
        <span class="settings" aria-label="Settings icon">
        ⚙
      </span>
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
.header {
  background-color: white;
  padding: 9px 13px 10px;
}

.navbar {
  background-color: #086db5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 9px 10px;
}

.logo {
  background-color: #f48328;
  border-radius: 14px;
  width: 88px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo img {
  width: 70px;
  height: 52px;
  object-fit: contain;
}

.nav-links {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex: 1;
  gap: 15px;
}

.nav-links a {
  color: white;
  font-size: clamp(12px, 1.9vw, 20px);
  text-decoration: none;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #f48328;
}

.settings {
  color: #f48328;
  font-size: 54px;
  line-height: 1;
  padding: 0 8px;
}

@media (max-width: 700px) {
  .navbar {
    flex-wrap: wrap;
  }

  .nav-links {
    order: 3;
    flex-basis: 100%;
    flex-wrap: wrap;
    padding: 10px 0;
  }

  .nav-links a {
    font-size: 14px;
  }

  .settings-link {
    font-size: 42px;
  }
}
</style>