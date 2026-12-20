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
        <span class="rating">{{ anime.rating }}</span>
      </div>
      <p class="meta">{{ anime.genre?.split(',')[0] }} · {{ anime.nb_episodes }} ép.</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: block;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.15s, box-shadow 0.15s;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(58, 45, 42, 0.12);
}
.card img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.infos {
  padding: 0.75rem;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
}
h3 {
  margin: 0;
  font-size: 1rem;
}
.rating {
  color: var(--accent);
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}
.meta {
  margin: 0.25rem 0 0;
  color: var(--muted);
  font-size: 0.8rem;
}
</style>