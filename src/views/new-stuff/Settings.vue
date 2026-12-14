<script setup>
import {ref} from 'vue';
import mainTemplate from "@/views/templates/MainTemplate.vue";

const notifications = ref(true)
</script>

<template>
  <main-template>
    <h1>Settings</h1>

    <div class="row">
      <h2 class="row"/>
      <h2 class="label">Notifications</h2>
      <div class="yes-no">
        <button :class="{off: notifications}" @click="notifcations = true">yes</button>
        <button :class="{off: notifications}" @click="notifcations = false">no</button>
      </div>
    </div>

    <div class="row">
      <h2 class="label">Brightnesss</h2>
      <div class="slider">
        <div class="slider-box"></div>

        <div class="row">
          <h3>Apperance</h3>
        </div>

        <div class="row">
          <h3>About</h3>
        </div>

        <div class="row">
          <h3>Help & Support</h3>
        </div>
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

.row h2 {
  display: flex;
  font-size: 4rem;
  flex-direction: row;
  font-family: Georgia sans, serif;
  color: #f48328;
  margin-bottom: 1rem;
  margin-top: 1rem;
}
.row h3 {
  display: flex;
  font-size: 4rem;
  flex-direction: row;
  font-family: Georgia sans, serif;
  color: #f48328;
  margin-bottom: 1rem;
  margin-top: 1rem;
}

.yes-no button {
  width: 120px;
  height: 80px;
  display: flex;
  text-align: center;
  gap: 5rem;
  background-color: white;
  color: #0c395b;
  cursor: pointer;
  font-size: 3rem;
}
.yes-no {
  display: flex;
  gap: 6rem;
}

.slider-box {
  display: block;
  width: 360px;
  height: 100px;
  background-color: #f48328;
  border: 15px solid white;
  margin: 0;
  cursor: pointer;
}
</style>