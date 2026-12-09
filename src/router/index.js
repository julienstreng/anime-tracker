import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AnimeDetailView from '../views/AnimeDetailView.vue'
import CollectionView from '../views/CollectionView.vue'
import LoginView from '../views/LoginView.vue'
import ProfileView from '../views/ProfileView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/anime/:id', component: AnimeDetailView },
  { path: '/collection', component: CollectionView },
  { path: '/login', component: LoginView },
  { path: '/profile', component: ProfileView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})