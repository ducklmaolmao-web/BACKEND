import { createRouter, createWebHistory } from 'vue-router'
import SachPage from '../views/SachPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: SachPage
  },
  {
    path: '/sach',
    name: 'sach',
    component: SachPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
