<script setup>
import AnimeCard from './AnimeCard.vue'

defineProps({
  animes: { type: Array, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <section>
    <h2>{{ title }}</h2>
    <div class="list">
      <AnimeCard v-for="anime in animes" :key="anime.id" :anime="anime" />
    </div>
  </section>
</template>

<style scoped>
.list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
</style>