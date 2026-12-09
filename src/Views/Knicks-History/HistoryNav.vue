<script setup>

</script>

<template>
  <section class="History-nav">
    <h4>History &amp; Knicks</h4>

    <div class="links">
      <a href="#">New faculty</a>

      <a href="#">Roster</a>

      <a href="">History</a>
      <router-link to="{name: 'history-details'} ">History Details</router-link>

      <a href="#">Stats</a>

      <a href="#">News</a>

      <a href="#">Staff</a>

      <a href="#">Shop</a>

      <a href="#">Schedule</a>

      <a href="#">Settings</a>
      <router-link to="{name: 'Knicks-History'} ">Knicks History</router-link>

      <a href="#">Knicks History</a>
    </div>
  </section>
</template>

<style scoped>
section.History-nav {

  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 4px;

    a {
      color: black;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-active {
        font-weight: bold;
      }
    }

    .indented {
      margin-left: 1rem;
      display: flex;
      flex-direction: column;

      a {
        color: #F48328;
      }
    }
  }
}
</style>