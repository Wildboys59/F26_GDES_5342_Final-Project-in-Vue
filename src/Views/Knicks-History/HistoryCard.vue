<script setup>
const props = defineProps({
  theirInfo: {
    type: Object,
    required: true
  }
})
</script>

<template>

  <p class="history-card">
    <span class="">{{ props.theirInfo.decades }} {{ props.theirInfo.description }}</span>
    <span class="paragraph">{{ props.theirInfo.paragraph }}</span>
  </p>

</template>

<style scoped>
p.history-card {
  font-size: 1rem;

  span {
    display: block;

    &.decades {
      font-weight: bold;
    }

    &.description {
      font-style: italic;
    }
  }

  a {
    display: block;
    color: black;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>