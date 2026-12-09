<script setup>

import NavTop from "@/components/NavTop.vue";
</script>

<template>
  <section class="container">

    <header>
      <router-link :to="{ name: 'home' }">
        <img src="../../assets/History-photo-Assets/Knicks-History-Top-Header.png" alt="Knicks header"/>
      </router-link>

      <img src="../../assets/History-photo-Assets/history-photo-knicks.jpg" alt="Knicks history"/>
    </header>

    <section class="middle">

      <section class="inner">

        <nav class="drop-down-menu">
          Navigate:

          <label for="major-navigation">
            <select name="major-navigation" id="major-navigation">
              <option value="">roster</option>
              <option value="HistoryPage">history</option>
              <option value="#">stats</option>
              <option value="#">news</option>
              <option value="#">staff</option>
              <option value="#">shop</option>
              <option value="#">schedule</option>
              <option value="#">settings</option>
              <router-link to="{name: 'Knicks-History'} ">Knicks History</router-link>
            </select>
          </label>
        </nav>

        <top-nav/>

        <main>
          <slot></slot>
        </main>

        <bottom-nav/>

      </section>
    </section>

  </section>

</template>

<style scoped>
section.container {
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  max-width: 780px;

  header {
    img {
      width: 100%;
      display: block;
    }
  }

  section.middle {
    /*height: 100%;*/
    display: flex;
    flex-direction: column;

    div.left-side {
      display: none;
    }

    section.inner {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      /*height: 100%;*/

      nav.drop-down-menu {
        display: flex;
        gap: 20px;
        justify-content: center;
        background-color: var(--grey-light);
        padding: 20px 10px;
        order: -1;

        label {
          display: flex;

          select {
            width: 100%;
          }
        }
      }

      main {
        padding: 30px;
      }
    }
  }

  footer {
    color: white;
    background-color: var(--engDeptGreen);
    text-align: center;
    padding: 10px;
    font-size: 10px;
  }

  /* Tablet and up overrides */
  @media screen and (width >= 600px) {
    section.middle {
      flex-direction: row;

      div.left-side {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 30%;
        background-color: var(--grey-light);
        border-right: 2px solid var(--green-light);
        padding-bottom: 20px;

        div.login-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
      }

      section.inner {
        width: 70%;

        nav.drop-down-menu {
          display: none;
        }

        nav {
          justify-content: flex-end;
        }

        main {
          min-height: 500px;
        }
      }
    }
  }
}
</style>