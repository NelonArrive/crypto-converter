import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: { name: 'converter' } },
    { path: '/converter', name: 'converter', component: () => import('../views/HomeView.vue') },
    { path: '/rates', name: 'rates', component: () => import('../views/RatesView.vue') },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: import('../views/NotFound.vue') },
  ],
})

export default router
