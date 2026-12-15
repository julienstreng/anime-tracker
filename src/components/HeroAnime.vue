<script setup>
defineProps({
  anime: { type: Object, required: true },
})
</script>

<template>
  <section class="hero">
    <img :src="anime.image" :alt="anime.title" />

    <div class="infos">
      <p>Recommandation du moment · {{ anime.rating }} / 10</p>
      <h2>{{ anime.title }}</h2>
      <p>{{ anime.description }}</p>

      <div class="tags">
        <span v-for="g in anime.genre?.split(',')" :key="g">{{ g.trim() }}</span>
      </div>
      <p>{{ anime.nb_episodes }} épisodes · {{ anime.studio }}</p>

      <div class="buttons">
        <RouterLink :to="`/anime/${anime.id}`">Découvrir la fiche →</RouterLink>
        <button type="button">Sauvegarder</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  gap: 1.5rem;
  border: 1px solid black;
  margin-bottom: 2rem;
}
.hero img {
  width: 60%;
  object-fit: cover;
}
.infos {
  padding: 1rem;
}
.tags {
  display: flex;
  gap: 0.5rem;
}
.tags span {
  border: 1px solid black;
  padding: 0 0.5rem;
}
.buttons {
  display: flex;
  gap: 1rem;
  align-items: center;
}
</style>