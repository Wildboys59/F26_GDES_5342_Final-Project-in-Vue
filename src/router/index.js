import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Homepage from "@/views/new-stuff/Homepage.vue";
import Roster from "@/views/new-stuff/Roster.vue";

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
      component: () => import('../components/HistoryPage.vue'),
    },
  ],
})

export default router