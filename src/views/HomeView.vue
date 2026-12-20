<script setup>
import { computed, onMounted, ref } from 'vue'
import HeroAnime from '../components/HeroAnime.vue'
import PopularAnimes from '../components/PopularAnimes.vue'
import RecentAnimes from '../components/RecentAnimes.vue'
import {
  getAnimes,
  getPopularAnimes,
  getRecentAnimes,
  getMostPopularAndRecentAnime,
} from '../lib/animes.js'

const animes = ref([])
const search = ref('')
const selectedGenre = ref('Tous')

onMounted(async () => {
  animes.value = await getAnimes()
})

function genresOf(anime) {
  return anime.genre ? anime.genre.split(',').map((g) => g.trim()) : []
}

const genres = computed(() => {
  const all = animes.value.flatMap(genresOf)
  return ['Tous', ...new Set(all)]
})

const filteredAnimes = computed(() => {
  const text = search.value.toLowerCase().trim()

  return animes.value.filter((anime) => {
    const matchesGenre =
      selectedGenre.value === 'Tous' || genresOf(anime).includes(selectedGenre.value)
    const matchesText =
      anime.title.toLowerCase().includes(text) ||
      (anime.genre ?? '').toLowerCase().includes(text)
    return matchesGenre && matchesText
  })
})

const featuredAnime = computed(() => getMostPopularAndRecentAnime(animes.value))
const popularAnimes = computed(() => getPopularAnimes(filteredAnimes.value))
const recentAnimes = computed(() => getRecentAnimes(filteredAnimes.value))
</script>

<template>
  <div class="page">
    <HeroAnime v-if="featuredAnime" :anime="featuredAnime" />

    <section class="filters">
      <div class="search-row">
        <input
          v-model="search"
          type="text"
          placeholder="Filtrer un anime par titre ou genre..."
        />
        <span class="count">{{ filteredAnimes.length }} résultats</span>
      </div>

      <div class="chips">
        <button
          v-for="g in genres"
          :key="g"
          type="button"
          :class="{ active: g === selectedGenre }"
          @click="selectedGenre = g"
        >
          {{ g }}
        </button>
      </div>
    </section>

    <PopularAnimes :animes="popularAnimes" title="Les plus populaires" />
    <RecentAnimes :animes="recentAnimes" title="Anime récents" />
  </div>
</template>

<style scoped>
.filters {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem;
  margin-bottom: 2rem;
}
.search-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
}
.search-row input {
  flex: 1;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg);
  font-family: inherit;
}
.count {
  font-size: 0.8rem;
  color: var(--muted);
  font-family: ui-monospace, monospace;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.chips button {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.2rem 0.8rem;
  font-size: 0.8rem;
  color: var(--text);
}
.chips button:hover {
  border-color: var(--accent);
}
.chips button.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  font-weight: 600;
}
</style>
