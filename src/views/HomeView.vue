<script setup>
import { getAnimes } from '../lib/animes.js'
import { onMounted, ref } from 'vue'
import AnimeCard from '../components/AnimeCard.vue'

const animes = ref([])

onMounted(async () => {
  animes.value = await getAnimes()
})
</script>

<template>
  <div class="page">
    <h1>Animes</h1>
    <div class="list">
      <AnimeCard v-for="anime in animes" :key="anime.id" :anime="anime" />
    </div>
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
