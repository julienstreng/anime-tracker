<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  getAnimeById,
  getEpisodesByAnime,
  getCommentsByAnime,
} from '../lib/animes.js'

const route = useRoute()

const anime = ref(null)
const episodes = ref([])
const comments = ref([])
const loading = ref(true)

const genres = computed(() =>
  anime.value?.genre ? anime.value.genre.split(',').map((g) => g.trim()) : [],
)
const latestEpisodes = computed(() => episodes.value.slice(0, 3))

onMounted(async () => {
  const id = route.params.id
  anime.value = await getAnimeById(id)
  if (anime.value) {
    episodes.value = await getEpisodesByAnime(id)
    comments.value = await getCommentsByAnime(id)
  }
  loading.value = false
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR')
}
</script>

<template>
  <div class="page">
    <RouterLink to="/">← Retour à l'accueil</RouterLink>

    <p v-if="loading">Chargement...</p>
    <p v-else-if="!anime">Anime introuvable.</p>

    <div v-else class="layout">
      <aside>
        <img :src="anime.image" :alt="anime.title" />

        <div class="box">
          <h3>Informations</h3>
          <p>Épisodes : {{ anime.nb_episodes }} ép.</p>
          <p>Statut : {{ anime.status }}</p>
          <p>Studio : {{ anime.studio }}</p>
          <p>Diffusion : {{ anime.date_diffusion }}</p>
          <p>Note moyenne : {{ anime.rating }} / 10</p>
        </div>
      </aside>

      <main>
        <div class="tags">
          <span v-for="g in genres" :key="g">{{ g }}</span>
        </div>

        <h1>{{ anime.title }}</h1>

        <div class="actions">
          <button type="button" disabled>Marquer comme vu</button>
          <button type="button" disabled>Sauvegarder</button>
          <button type="button" disabled>Liker</button>
          <button type="button" disabled>Favoris</button>
        </div>

        <section>
          <h2>Synopsis</h2>
          <p>{{ anime.description }}</p>
        </section>

        <section class="box">
          <h2>Derniers épisodes</h2>
          <p>{{ episodes.length }} / {{ anime.nb_episodes }} disponibles</p>
          <ul>
            <li v-for="ep in latestEpisodes" :key="ep.id">
              Ép. {{ ep.number }} · {{ ep.title }} · {{ ep.duration }} min
            </li>
          </ul>
          <p v-if="episodes.length === 0">Aucun épisode pour le moment.</p>
        </section>

        <section class="box">
          <h2>Commentaires</h2>
          <p>{{ comments.length }} commentaires</p>

          <form @submit.prevent>
            <textarea placeholder="Partagez votre avis sur cet anime..." disabled></textarea>
            <button type="button" disabled>Publier le commentaire</button>
          </form>

          <div v-for="c in comments" :key="c.id" class="comment">
            <strong>{{ c.users?.username ?? 'Anonyme' }}</strong>
            <span> · {{ formatDate(c.created_at) }}</span>
            <p>{{ c.content }}</p>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
}
aside {
  width: 260px;
}
aside img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border: 1px solid black;
}
main {
  flex: 1;
}
.box {
  border: 1px solid black;
  padding: 1rem;
  margin-top: 1rem;
}
.tags {
  display: flex;
  gap: 0.5rem;
}
.tags span {
  border: 1px solid black;
  padding: 0 0.5rem;
}
.actions {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
}
textarea {
  width: 100%;
  min-height: 80px;
}
.comment {
  border-top: 1px solid black;
  margin-top: 1rem;
  padding-top: 0.5rem;
}
</style>