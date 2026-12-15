<script setup>
defineProps({
  anime: { type: Object, required: true },
})
</script>

<template>
  <RouterLink :to="`/anime/${anime.id}`" class="card">
    <img :src="anime.image" :alt="anime.title" />
    <div class="infos">
      <div class="top">
        <h3>{{ anime.title }}</h3>
        <span>{{ anime.rating }}</span>
      </div>
      <p>{{ anime.genre?.split(',')[0] }} · {{ anime.nb_episodes }} ép.</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: block;
  border: 1px solid black;
  text-decoration: none;
  color: inherit;
}
.card img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  display: block;
}
.infos {
  padding: 0.5rem;
}
.top {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}
h3,
p {
  margin: 0;
}
</style>