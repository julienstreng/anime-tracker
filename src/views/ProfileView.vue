<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AnimeCard from '../components/AnimeCard.vue'
import { getCurrentUser } from '../lib/users.js'
import { getUserCollection } from '../lib/collection.js'

const router = useRouter()

const loading = ref(true)
const profile = ref({ username: '', email: '', memberSince: '' })
const collection = ref([])

const tabs = [
  { key: 'watched', label: 'Animes vus', filter: (item) => item.status === 'watched' },
  { key: 'saved', label: 'Sauvegardés', filter: (item) => item.status === 'saved' },
  { key: 'liked', label: 'Likés', filter: (item) => item.is_liked },
  { key: 'favorite', label: 'Favoris', filter: (item) => item.is_favorite },
]
const activeTab = ref('watched')

const counts = computed(() =>
  Object.fromEntries(tabs.map((t) => [t.key, collection.value.filter(t.filter).length])),
)

const visibleItems = computed(() => {
  const tab = tabs.find((t) => t.key === activeTab.value)
  return collection.value.filter(tab.filter)
})

const initials = computed(() => profile.value.username.slice(0, 2).toUpperCase())

onMounted(async () => {
  const user = await getCurrentUser()

  if (!user) {
    router.replace('/login?redirect=/profile')
    return
  }

  profile.value = {
    username: user.user_metadata?.username ?? user.email,
    email: user.email,
    memberSince: new Date(user.created_at).toLocaleDateString('fr-FR'),
  }
  collection.value = await getUserCollection(user.id)
  loading.value = false
})
</script>

<template>
  <div class="page">
    <p v-if="loading">Chargement...</p>

    <template v-else>
      <section class="header">
        <span class="avatar">{{ initials }}</span>

        <div class="identity">
          <h1>@{{ profile.username }}</h1>
          <p class="muted">{{ profile.email }}</p>
          <p class="muted">Membre depuis le {{ profile.memberSince }}</p>
        </div>

        <div class="stats">
          <div v-for="t in tabs" :key="t.key" class="stat">
            <strong>{{ counts[t.key] }}</strong>
            <span>{{ t.label }}</span>
          </div>
        </div>
      </section>

      <nav class="tabs">
        <button
          v-for="t in tabs"
          :key="t.key"
          type="button"
          :class="{ active: t.key === activeTab }"
          @click="activeTab = t.key"
        >
          {{ t.label }} ({{ counts[t.key] }})
        </button>
      </nav>

      <p v-if="visibleItems.length === 0" class="muted">Rien ici pour le moment.</p>

      <div class="grid">
        <AnimeCard v-for="item in visibleItems" :key="item.id" :anime="item.anime" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  margin-bottom: 2rem;
}
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 1.4rem;
  font-weight: 700;
}
.identity {
  flex: 1;
  min-width: 200px;
}
h1 {
  margin: 0 0 0.25rem;
  font-size: 1.6rem;
}
.muted {
  margin: 0;
  color: var(--muted);
  font-size: 0.85rem;
}

.stats {
  display: flex;
  gap: 0.5rem;
}
.stat {
  display: flex;
  flex-direction: column;
  min-width: 90px;
  padding: 0.6rem 1rem;
  background: var(--chip);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  text-align: center;
}
.stat strong {
  font-size: 1.4rem;
}
.stat span {
  font-size: 0.75rem;
  color: var(--muted);
}

.tabs {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
}
.tabs button {
  margin-bottom: -1px;
  padding: 0.6rem 0;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 600;
}
.tabs button:hover {
  color: var(--text);
}
.tabs button.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
</style>