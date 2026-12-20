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
section {
  margin-bottom: 2.5rem;
}
h2 {
  font-size: 1.2rem;
  margin: 0 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}
.list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
</style>