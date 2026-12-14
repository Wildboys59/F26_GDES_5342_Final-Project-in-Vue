<script setup>
import mainTemplate from "@/views/templates/MainTemplate.vue";
import { ref } from "vue";

import staff1 from "@/assets/Justin-Photos/mike-brown.jpg";
import staff2 from "@/assets/Justin-Photos/rick-brunson.jpg";
import staff3 from "@/assets/Justin-Photos/mark-bryant.jpeg";
import staff4 from "@/assets/Justin-Photos/darren-erman.jpg";
import staff5 from "@/assets/Justin-Photos/riccardo-fois.jpg";
import staff6 from "@/assets/Justin-Photos/brendan-oconnor.jpg";

const staffs = ref([
  {
    id: 1,
    title: "Mike Brown",
    position: "Head Coach",
    image: staff1
  },
  {
    id: 2,
    title: "Rick Brunson",
    position: "Assistant Coach",
    image: staff2
  },
  {
    id: 3,
    title: "Mark Bryant",
    position: "Assistant Coach",
    image: staff3
  },
  {
    id: 4,
    title: "Darren Erman",
    position: "Assistant Coach",
    image: staff4
  },
  {
    id: 5,
    title: "Riccardo Fois",
    position: "Assistant Coach",
    image: staff5
  },
  {
    id: 6,
    title: "Brendan O'Connor",
    position: "Assistant Coach",
    image: staff6
  }
]);
</script>

<template>
  <main-template>
    <div class="staffs-container">
      <h1>COACHING STAFF</h1>

      <div class="staffs-flex">
        <div
            v-for="staff in staffs"
            :key="staff.id"
            class="staffs-card"
        >
          <img :src="staff.image" :alt="staff.title" class="staff-img" />
          <h2 class="staff-title">{{ staff.title }}</h2>
          <p class="staff-position">{{ staff.position }}</p>
        </div>
      </div>
    </div>
  </main-template>
</template>

<style scoped>
.staffs-container {
  padding: 20px 20px 30px 20px;
}

h1 {
  text-align: center;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 48px;
  font-weight: bold;
  color: white;
}

@media screen and (width < 700px) {
  .staffs-container {
    flex-direction: column;
  }

  .staff-img {
    width: 100%;
    max-width: 900px;
    height: auto;
    display: block;
    margin: 0 auto;
  }
}
</style>