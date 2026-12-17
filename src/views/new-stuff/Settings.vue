<script setup>
import {ref} from 'vue';
import mainTemplate from "@/views/templates/MainTemplate.vue";

const isOrange = ref(true)
const isNotificationsTurnedOn = ref(false)
</script>

<template>
  <main-template>
    <h1>Settings</h1>

    <div class="row">
      <h2 class="row"/>
      <h2 class="label">Notifications</h2>
      <div class="yes-no">
        <button :class="{ 'on': isNotificationsTurnedOn }" @click="isNotificationsTurnedOn = true">yes</button>
        <button :class="{ 'off' : !isNotificationsTurnedOn}" @click="isNotificationsTurnedOn = false">no</button>
      </div>
    </div>

    <div class="row">
      <h2 class="label">Color Background</h2>

      <div class="slider-box" :class="{ 'blue' : !isOrange }" @click="isOrange = !isOrange"/>

      <div class="row">
        <h3>Appearance</h3>
      </div>

      <div class="row">
        <h3>About</h3>
      </div>

      <div class="row">
        <h3>Help & Support</h3>
      </div>
    </div>
  </main-template>
</template>

<style scoped>

h1 /*Big header*/
{
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: .5rem;
  margin-top: .5rem;
  color: white;
  font-family: Georgia sans, serif;
}

.row {
  display: block;
}

.row h2, h3 {
  display: flex;
  font-size: 4rem;
  flex-direction: row;
  font-family: Georgia sans, serif;
  color: var(--Knicksorgange);
  margin-bottom: 1rem;
  margin-top: 1rem;
}

.yes-no {
  display: flex;
  gap: 6rem;

  button {
    width: 120px;
    height: 80px;
    display: flex;
    gap: 5rem;
    justify-content: center;
    background-color: white;
    color: var(--Knicksdarkblue);
    cursor: pointer;
    font-size: 3rem;
    text-align: center;

    &.on, &.off {
      color: white;
    }

    &.on {
      background-color: var(--Knicksorgange);
    }

    &.off {
      background-color: var(--Knicksdarkblue);
    }
  }
}

.slider-box {
  display: block;
  width: 360px;
  height: 100px;
  background-color: var(--Knicksorgange);
  border: 15px solid white;
  margin: 0;
  cursor: pointer;

  &.blue {
    background-color: var(--Knicksblue);
  }
}
</style>