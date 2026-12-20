<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getCurrentUser } from '../lib/users.js'
import { getUserCollection } from '../lib/collection.js'

const router = useRouter()

const loading = ref(true)
const profile = ref({ username: '', email: '', memberSince: '' })
const collection = ref([])

// Les 4 onglets, chacun avec sa règle de filtrage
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

function firstGenre(anime) {
  return anime.genre?.split(',')[0].trim()
}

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
      <section class="header box">
        <div class="identity">
          <h1>@{{ profile.username }}</h1>
          <p>{{ profile.email }}</p>
          <p>Membre depuis le {{ profile.memberSince }}</p>
        </div>

        <div class="stats">
          <div v-for="t in tabs" :key="t.key" class="box stat">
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

      <p v-if="visibleItems.length === 0">Rien ici pour le moment.</p>

      <div class="grid">
        <RouterLink
          v-for="item in visibleItems"
          :key="item.id"
          :to="`/anime/${item.anime.id}`"
          class="box card"
        >
          <img :src="item.anime.image" :alt="item.anime.title" />
          <div class="top">
            <strong>{{ item.anime.title }}</strong>
            <span>{{ item.anime.nb_episodes }} ép.</span>
          </div>
          <p>{{ firstGenre(item.anime) }} · {{ item.anime.status }}</p>
        </RouterLink>
      </div>
    </template>
  </div>
</template>

<style scoped>
.box {
  border: 1px solid black;
  padding: 1rem;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}
.stats {
  display: flex;
  gap: 0.5rem;
}
.stat {
  display: flex;
  flex-direction: column;
  text-align: center;
  min-width: 80px;
}
.tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}
.tabs button.active {
  font-weight: bold;
  border: 2px solid black;
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
.card {
  display: block;
  text-decoration: none;
  color: inherit;
}
.card img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}
</style>