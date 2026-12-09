import { createRouter, createWebHistory } from 'vue-router'
import Homepage from "@/views/new-stuff/Homepage.vue";
import Roster from "@/views/new-stuff/Roster.vue";
import History from "@/Views/new-stuff/History.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Homepage,
    },
    {
      path: '/roster',
      name: 'roster',
      component: Roster
    },
    {
      path: '/history',
      name: 'history',
      component: History
    },
  ],
})

export default router