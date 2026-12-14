import { createRouter, createWebHistory } from 'vue-router'

import Homepage from "@/views/new-stuff/Homepage.vue";
import Roster from "@/views/new-stuff/Roster.vue";
import History from "@/views/new-stuff/History.vue";
import Stats from "@/views/new-stuff/Stats.vue";
import News from "@/views/new-stuff/News.vue";
import Staff from "@/views/new-stuff/Staff.vue";
import Shop from "@/views/new-stuff/Shop.vue";
import Schedule from "@/views/new-stuff/Schedule.vue";
import Settings from "@/views/new-stuff/Settings.vue";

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
      path: '/stats',
      name: 'stats',
      component: Stats,
    },
    {
      path: '/news',
      name: 'news',
      component: News,
    },
    {
      path: '/staff',
      name: 'staff',
      component: Staff,
    },
    {
      path: '/shop',
      name: 'shop',
      component: Shop,
    },
    {
      path: '/schedule',
      name: 'schedule',
      component: Schedule,
    },
    {
      path: '/settings',
      name: 'settings',
      component: Settings,
    },
  ],
})

export default router