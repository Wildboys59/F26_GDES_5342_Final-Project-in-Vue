<script setup>
import { ref } from 'vue'



const products = ref([
  {
    id: 1,
    name: 'New York Knicks Jalen Brunson Nike Blue Swingman Jersey - Icon Edition',
    price: '$124.99',
    image: './assets/jalen-brunson.jpg'
  },
  {
    id: 2,
    name: 'New York Knicks Karl Anthony Towns Nike Blue Swingman Jersey - Icon Edition',
    price: '$124.99',
    image: '/images/brunson-jersey.png'
  },
  {
    id: 3,
    name: 'New York Knicks Og Anunoby Nike Blue Swingman Jersey - Icon Edition',
    price: '$124.99',
    image: '/images/brunson-jersey.png'
  },
  {
    id: 4,
    name: 'New York Knicks Mikal Bridges Nike Blue Swingman Jersey - Icon Edition',
    price: '$124.99',
    image: '/images/brunson-jersey.png'
  },
  {
    id: 5,
    name: 'New York Knicks Josh Hart Nike Blue Swingman Jersey - Icon Edition',
    price: '$124.99',
    image: '/images/brunson-jersey.png'
  },
  {
    id: 6,
    name: 'New York Knicks Jose Alvarado Nike Blue Swingman Jersey - Icon Edition',
    price: '$124.99',
    image: '/images/brunson-jersey.png'
  }
])
</script>

<template>
  <div class="page">

    <!-- Navigation Bar -->
    <header class="navbar">

      <div class="logo">
        <img src="#" alt="New York Knicks Logo">
      </div>

      <nav>
        <a href="#">ROSTER</a>
        <a href="#">HISTORY</a>
        <a href="#">STATS</a>
        <a href="#">NEWS</a>
        <a href="#">SHOP</a>
        <a href="#">SCHEDULE</a>
        <a href="#">STAFF</a>
      </nav>

      <div class="settings">
        ⚙
      </div>

    </header>

    <!-- Shop Section -->
    <main class="shop-container">

      <h1>SHOP</h1>

      <!-- Product Grid -->
      <section class="product-grid">

        <article
            class="product"
            v-for="product in products"
            :key="product.id"
        >

          <img
              :src="product.image"
              :alt="product.name"
              class="product-image"
          >

          <h3>{{ product.name }}</h3>

          <p class="price">{{ product.price }}</p>

        </article>

      </section>

    </main>

  </div>
</template>

<style>
/* General Page Styling */

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}

/* Main Page */

.page {
  background-color: #f58220;
  min-height: 100vh;
  padding: 8px 10px 20px;
}

/* Navigation Bar */

.navbar {
  background-color: #0871b5;
  border: 4px solid white;
  height: 100px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 8px 25px;
}

/* Knicks Logo */

.logo {
  background-color: #f58220;
  width: 125px;
  height: 78px;
  border-radius: 18px;

  display: flex;
  justify-content: center;
  align-items: center;
}

.logo img {
  width: 95%;
  height: 95%;
  object-fit: contain;
}

/* Navigation Links */

nav {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex: 1;
}

nav a {
  color: white;
  text-decoration: none;
  font-family: Georgia, serif;
  font-size: 22px;
}

nav a:nth-child(5) {
  color: #f58220;
}

/* Settings Icon */

.settings {
  color: #f58220;
  font-size: 65px;
  line-height: 1;
  margin-left: 20px;
}

/* Shop Container */

.shop-container {
  background-color: #0871b5;
  border-left: 14px solid #f58220;
  border-right: 14px solid #f58220;
  border-bottom: 14px solid #f58220;

  min-height: 930px;
  padding: 25px 6%;
}

/* Shop Heading */

h1 {
  color: white;
  font-family: Georgia, serif;
  font-size: 85px;
  font-weight: normal;
  text-align: center;

  margin: 0 0 45px;
}

/* Product Grid */

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 12%;
  row-gap: 50px;
}

/* Individual Products */

.product {
  color: white;
  max-width: 250px;
}

.product-image {
  width: 100%;
  height: 232px;
  object-fit: contain;
  background-color: white;
  display: block;
}

/* Product Description */

.product h3 {
  font-size: 14px;
  font-weight: bold;
  line-height: 1.25;
  margin: 10px 5px;
}

/* Product Price */

.price {
  font-size: 13px;
  margin: 15px 5px;
  color: white;
}

/* Responsive Design */

@media (max-width: 768px) {

  .navbar {
    height: auto;
    flex-wrap: wrap;
    gap: 15px;
  }

  nav {
    flex-wrap: wrap;
    gap: 15px;
  }

  nav a {
    font-size: 15px;
  }

  .settings {
    font-size: 40px;
  }

  h1 {
    font-size: 55px;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }

}

@media (max-width: 480px) {

  .product-grid {
    grid-template-columns: 1fr;
    justify-items: center;
  }

}
</style>