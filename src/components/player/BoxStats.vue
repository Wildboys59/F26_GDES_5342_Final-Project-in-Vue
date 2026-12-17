<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  }
})
</script>

<template>
  <section class="box-stats">
    <div class="label">
      {{ label }}
    </div>

    <div class="value">
      {{ value }}
    </div>
  </section>
</template>

<style scoped>
section.box-stats {
  font-family: Arial, Helvetica, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;

  .label {
    font-size: 0.5rem;
  }

  .value {
    font-size: 1rem;
    font-weight: bold;
  }
}
</style>