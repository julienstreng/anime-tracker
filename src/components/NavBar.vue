<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  user: { type: Object, default: null },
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

const displayName = computed(
  () => props.user?.user_metadata?.username ?? props.user?.email ?? '',
)
const initials = computed(() => displayName.value.slice(0, 2).toUpperCase())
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

    <div v-if="user" class="auth">
      <RouterLink to="/profile" class="user">
        <span class="avatar">{{ initials }}</span>
        <span class="username">{{ displayName }}</span>
      </RouterLink>
      <button type="button" class="btn btn-outline" @click="$emit('logout')">
        Déconnexion
      </button>
    </div>

    <div v-else class="auth">
      <RouterLink to="/login" class="btn btn-outline">Se connecter</RouterLink>
      <RouterLink to="/signup" class="btn btn-primary">S'inscrire</RouterLink>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem 1.5rem;
  padding: 0.75rem 1.5rem;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 2rem;
}

.logo {
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}

.links {
  display: flex;
  gap: 1.25rem;
}
.links a {
  padding-bottom: 2px;
  border-bottom: 2px solid transparent;
  color: var(--text);
  font-size: 0.9rem;
  text-decoration: none;
}
.links a:hover {
  color: var(--accent);
}
.links a.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.auth {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.user {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-right: 0.5rem;
  color: var(--text);
  text-decoration: none;
}
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 700;
}
.username {
  font-size: 0.9rem;
  font-weight: 600;
}
</style>