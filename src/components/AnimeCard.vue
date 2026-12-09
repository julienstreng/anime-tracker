<script setup>
defineProps({
  anime: { type: Object, required: true },
})
</script>

<template>
  <RouterLink :to="`/anime/${anime.id}`" class="card">
    <img :src="anime.image" :alt="anime.title" />
    <h3>{{ anime.title }}</h3>
    <p>{{ anime.studio }} · ⭐ {{ anime.rating }}</p>
  </RouterLink>
</template>

<style scoped>
.card {
  display: block;
  width: 200px;
  border: 1px solid black;
  text-decoration: none;
  color: inherit;
}
.card img {
  width: 100%;
  height: 280px;
  object-fit: cover;
}
</style>