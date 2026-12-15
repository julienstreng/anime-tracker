import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AnimeDetailView from '../views/AnimeDetailView.vue'
import ProfileView from '../views/ProfileView.vue'
import AuthView from '../views/AuthView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/anime/:id', component: AnimeDetailView },
  { path: '/login', component: AuthView },
  { path: '/signup', component: AuthView },
  { path: '/profile', component: ProfileView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})