<script setup>
import mainTemplate from "@/views/templates/MainTemplate.vue";
import { ref } from "vue";

import jersey1 from "@/assets/Justin-Photos/jalen-brunson.jpg";
import jersey2 from "@/assets/Justin-Photos/karl-anthony-towns.webp";
import jersey3 from "@/assets/Justin-Photos/og-anunoby.webp";
import jersey4 from "@/assets/Justin-Photos/josh-hart.webp";
import jersey5 from "@/assets/Justin-Photos/mikal-bridges.webp";
import jersey6 from "@/assets/Justin-Photos/jose-alvarado.jpeg";

const products = ref([
  {
    id: 1,
    title: "New York Knicks Jalen Brunson Nike Blue Swingman Jersey - Icon Edition",
    price: 124.99,
    image: jersey1
  },
  {
    id: 2,
    title: "New York Knicks Karl Anthony Towns Nike Blue Swingman Jersey - Icon Edition",
    price: 124.99,
    image: jersey2
  },
  {
    id: 3,
    title: "New York Knicks Og Anunoby Nike Blue Swingman Jersey - Icon Edition",
    price: 124.99,
    image: jersey3
  },
  {
    id: 4,
    title: "New York Knicks Josh Hart Nike Blue Swingman Jersey - Icon Edition",
    price: 124.99,
    image: jersey4
  },
  {
    id: 5,
    title: "New York Knicks Mikal Bridges Nike Blue Swingman Jersey - Icon Edition",
    price: 124.99,
    image: jersey5
  },
  {
    id: 6,
    title: "New York Knicks Jose Alvarado Nike Blue Swingman Jersey - Icon Edition",
    price: 124.99,
    image: jersey6
  }
]);
</script>

<template>
  <main-template>
    <div class="shop-container">
      <h1>SHOP</h1>
    </div>

    <div class="product-flex">
      <div
          v-for="product in products"
          :key="product.id"
          class="product-card"
      >
        <img :src="product.image" :alt="product.title" class="product-img" />
        <h2 class="product-title">{{ product.title }}</h2>
        <p class="product-price">${{ product.price }}</p>
      </div>
    </div>
  </main-template>
</template>

<style scoped>
.shop-container {
  padding: 20px 20px 30px 20px;
}

h1 {
  text-align: center;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 48px;
  font-weight: bold;
  color: white;
}

/* Mobile */
.product-flex {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 20px;
  max-width: 1100px;
  margin: 0 auto;
}

.product-card {
  width: 75%;
  margin-bottom: 40px;
  font-family: Arial, Helvetica, sans-serif;
}

.product-img {
  width: 100%;
  display: block;
}

.product-title {
  font-size: 16px;
  font-weight: bold;
  margin: 12px 0 8px 0;
  color: white;
}

.product-price {
  font-size: 12px;
  font-weight: bold;
  margin: 0;
  color: white;
}

/* Desktop */
@media screen and (width >= 700px) {
  .shop-container {
    padding: 20px 40px 60px 40px;
  }

  h1 {
    font-size: 48px;
  }

  .product-flex {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .product-card {
    width: 28%;
    margin-bottom: 50px;
  }
}
@media screen and (width < 700px) {

  .shop-container {
    flex-direction: column;
  }

  .product-card {
    width: 100%;
    max-width: 900px;
    height: auto;
    display: block;
    margin: 0 auto;
    float: left;
  }
}
</style>
