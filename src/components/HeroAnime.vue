<script setup>
import { computed } from 'vue'

const props = defineProps({
  anime: { type: Object, required: true },
})

const genres = computed(() =>
  props.anime.genre ? props.anime.genre.split(',').map((g) => g.trim()) : [],
)
</script>

<template>
  <section class="hero">
    <img :src="anime.image" :alt="anime.title" />

    <div class="infos">
      <div class="badges">
        <span class="badge">Recommandation du moment</span>
        <span class="score">{{ anime.rating }} / 10</span>
      </div>

      <h2>{{ anime.title }}</h2>
      <p class="desc">{{ anime.description }}</p>

      <div class="tags">
        <span v-for="g in genres" :key="g" class="chip">{{ g }}</span>
      </div>
      <p class="meta">{{ anime.nb_episodes }} épisodes · {{ anime.studio }}</p>

      <div class="actions">
        <RouterLink :to="`/anime/${anime.id}`" class="btn btn-primary">
          Découvrir la fiche →
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  margin-bottom: 2rem;
}
.hero img {
  width: 100%;
  height: 100%;
  min-height: 300px;
  object-fit: cover;
}
.infos {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
}
.badges {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.badge {
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.15rem 0.7rem;
  border-radius: 999px;
}
.score {
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
  color: var(--muted);
}
h2 {
  margin: 0;
  font-size: 1.8rem;
}
.desc {
  margin: 0;
  color: var(--muted);
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.meta {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}
.actions {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}

@media (max-width: 800px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>