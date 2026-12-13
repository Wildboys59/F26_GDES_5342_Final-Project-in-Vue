import { createRouter, createWebHistory } from 'vue-router'
import Homepage from "@/views/new-stuff/Homepage.vue";
import Roster from "@/views/new-stuff/Roster.vue";
import History from "@/views/new-stuff/History.vue";
import Stats from "@/views/new-stuff/Stats.vue";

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
      component: Roster,
    },
    {
      path: '/history',
      name: 'history',
      component: History,
    },
    {
      path: 'stats',
      name: 'stats',
      component: Stats,
    }
  ],
})

export default router