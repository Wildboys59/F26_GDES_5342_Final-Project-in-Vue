<script setup>

</script>

<template>
  <main class="knicks-home">
    <slot>
      <p>body content would go here</p>
    </slot>
  </main>
</template>

<style scoped>
.knicks-home {
  background-color: #0d6eaa;
  border: 16px solid #f48328;
  border-top: none;
  padding: 36px 4.5% 52px;
  color: white;
  min-height: 800px;
}
</style>