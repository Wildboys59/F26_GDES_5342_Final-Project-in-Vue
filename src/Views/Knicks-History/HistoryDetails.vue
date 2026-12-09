<script setup>
import {ref, watch} from "vue";
import {useRoute} from 'vue-router';
import NewHistoryData from "@/Data/NewHistoryData.js";

const route = useRoute()
const history = ref(null)

const loadHistory = async (id) => {
  history.value = newHistoryData.find(history => history.id === Number(id)) ?? null
}

console.log('What is the value of History now? ', facultyMember.value)

watch(
    () => route.params.historyId,
    (id) => loadHistory(id),
    {immediate: true}
)
</script>

<template>
  <div v-if="History" class="container">
    <h4 v-text="`${history.subtitle} ${history.description}}</h4>

  <img :src="history.photo" alt=Knicks-history-photo

    <p v-text="history.data"/>

  </div>

  <p v-else>Sorry, no history found at this id: {{ route.params.historyId }}</p>

</template>

<style scoped>
div.container {
  border: 1px dotted red;

  img {
    float: left;
    margin: 0 10px 10px 0;
  }
}
</style>