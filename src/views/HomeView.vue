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
      <input
        v-model="search"
        type="text"
        placeholder="Filtrer un anime par titre ou genre..."
      />
      <span>{{ filteredAnimes.length }} résultats</span>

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
  border: 1px solid black;
  padding: 1rem;
  margin-bottom: 2rem;
}
.filters input {
  width: 70%;
  margin-right: 1rem;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}
.chips button.active {
  font-weight: bold;
  border: 2px solid black;
}
</style>
