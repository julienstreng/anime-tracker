<script setup>
import { onMounted, ref } from 'vue'
import AnimeCard from '../components/AnimeCard.vue'
import PopularAnimes from '../components/PopularAnimes.vue'
import RecentAnimes from '../components/RecentAnimes.vue'
import {
  getAnimes,
  getPopularAnimes,
  getRecentAnimes,
  getMostPopularAndRecentAnime,
} from '../lib/animes.js'

const animes = ref([])
const popularAnimes = ref([])
const recentAnimes = ref([])
const featuredAnime = ref(null)

onMounted(async () => {
  animes.value = await getAnimes()
  popularAnimes.value = getPopularAnimes(animes.value)
  recentAnimes.value = getRecentAnimes(animes.value)
  featuredAnime.value = getMostPopularAndRecentAnime(animes.value)
})
</script>

<template>
  <div class="page">
    <h1>Accueil</h1>

    <section v-if="featuredAnime">
      <h2>Recommandation</h2>
      <AnimeCard :anime="featuredAnime" />
    </section>

    <PopularAnimes :animes="popularAnimes" title="Animes populaires" />
    <RecentAnimes :animes="recentAnimes" title="Animes récents" />

    <section>
      <h2>Tous les animes</h2>
      <div class="list">
        <AnimeCard v-for="anime in animes" :key="anime.id" :anime="anime" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
