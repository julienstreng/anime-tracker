<script setup>
import { useRoute } from 'vue-router'

defineProps({
  user: {
    type: Object,
    default: null,
  },
})

defineEmits(['logout'])

const route = useRoute()

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/anime/1', label: "Détail d'un anime", match: '/anime' },
  { to: '/profile', label: 'Mon profil' },
]

function isActive(link) {
  const path = link.match ?? link.to
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}
</script>

<template>
  <header class="navbar">
    <div class="left">
      <RouterLink to="/" class="logo">📖 Anime-Tracker</RouterLink>

      <nav class="links">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :class="{ active: isActive(link) }"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
<div v-if="user" class="user-profile">
        <span class="avatar avatar-placeholder" aria-hidden="true">👤</span>
        <span class="user-name">{{ user.email }}</span>
        <button @click="$emit('logout')" class="logout">Logout</button>
      </div>
    <div v-else class="auth">
      <RouterLink to="/login" class="btn btn-outline">Se connecter</RouterLink>
      <RouterLink to="/signup" class="btn btn-filled">S'inscrire</RouterLink>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid var(--border);
  background: var(--bg);
}
.left {
  display: flex;
  align-items: center;
  gap: 2rem;
}
.logo {
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
}
.links {
  display: flex;
  gap: 1.25rem;
}
.links a {
  color: var(--text);
  text-decoration: none;
  font-size: 0.9rem;
  padding-bottom: 2px;
}
.links a.active {
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
}
.auth {
  display: flex;
  gap: 0.5rem;
}
.btn {
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: 1px solid var(--accent);
}
.btn-outline {
  color: var(--accent);
  background: transparent;
}
.btn-filled {
  color: white;
  background: var(--accent);
}
</style>