import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

import Shop from '../views/Shop.vue'
import News from "@/views/News.vue";
import Staff from "@/views/Staff.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/shop',
      name: 'shop',
      component: Shop,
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
    }
  ],
})

export default router
