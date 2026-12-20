<script setup>
import { computed, inject, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  getAnimeById,
  getEpisodesByAnime,
  getCommentsByAnime,
  addComment,
} from '../lib/animes.js'
import { getCollectionItem, saveCollectionItem } from '../lib/collection.js'

const route = useRoute()
const currentUser = inject('authUser')

const anime = ref(null)
const episodes = ref([])
const comments = ref([])
const loading = ref(true)

const newComment = ref('')
const commentError = ref('')
const isPosting = ref(false)

const item = ref(null) 
const isSaving = ref(false)

const genres = computed(() =>
  anime.value?.genre ? anime.value.genre.split(',').map((g) => g.trim()) : [],
)
const latestEpisodes = computed(() => episodes.value.slice(0, 3))

const isWatched = computed(() => item.value?.status === 'watched')
const isSaved = computed(() => item.value?.status === 'saved')
const isLiked = computed(() => item.value?.is_liked === true)
const isFavorite = computed(() => item.value?.is_favorite === true)

onMounted(async () => {
  const id = route.params.id
  anime.value = await getAnimeById(id)
  if (anime.value) {
    episodes.value = await getEpisodesByAnime(id)
    comments.value = await getCommentsByAnime(id)
  }
  loading.value = false
})

watch(
  [currentUser, anime],
  async ([user, a]) => {
    item.value = user && a ? await getCollectionItem(user.id, a.id) : null
  },
  { immediate: true },
)

async function update(changes) {
  if (!currentUser.value) return
  isSaving.value = true
  const { data, error } = await saveCollectionItem(
    currentUser.value.id,
    anime.value.id,
    changes,
  )
  if (!error) item.value = data
  isSaving.value = false
}

function toggleStatus(status) {
  update({ status: item.value?.status === status ? null : status })
}

function toggleFlag(flag) {
  update({ [flag]: !item.value?.[flag] })
}

async function submitComment() {
  const content = newComment.value.trim()
  if (!content || !currentUser.value) return

  isPosting.value = true
  commentError.value = ''

  const { data, error } = await addComment({
    animeId: anime.value.id,
    userId: currentUser.value.id,
    username: currentUser.value.user_metadata?.username ?? 'Anonyme',
    content,
  })

  if (error) {
    commentError.value = 'Impossible de publier le commentaire.'
  } else {
    comments.value.unshift(data) 
    newComment.value = ''
  }
  isPosting.value = false
}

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
          <button
            type="button"
            :class="{ active: isWatched }"
            :disabled="!currentUser || isSaving"
            @click="toggleStatus('watched')"
          >
            {{ isWatched ? '✓ Vu' : 'Marquer comme vu' }}
          </button>
          <button
            type="button"
            :class="{ active: isSaved }"
            :disabled="!currentUser || isSaving"
            @click="toggleStatus('saved')"
          >
            {{ isSaved ? '✓ Sauvegardé' : 'Sauvegarder' }}
          </button>
          <button
            type="button"
            :class="{ active: isLiked }"
            :disabled="!currentUser || isSaving"
            @click="toggleFlag('is_liked')"
          >
            {{ isLiked ? '♥ Liké' : 'Liker' }}
          </button>
          <button
            type="button"
            :class="{ active: isFavorite }"
            :disabled="!currentUser || isSaving"
            @click="toggleFlag('is_favorite')"
          >
            {{ isFavorite ? '★ Favori' : 'Favoris' }}
          </button>
        </div>
        <p v-if="!currentUser">
          <RouterLink to="/login">Connectez-vous</RouterLink> pour gérer votre collection.
        </p>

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

          <form v-if="currentUser" @submit.prevent="submitComment">
            <textarea
              v-model="newComment"
              placeholder="Partagez votre avis sur cet anime..."
              required
            ></textarea>
            <button type="submit" :disabled="isPosting">Publier le commentaire</button>
          </form>
          <p v-else>
            <RouterLink to="/login">Connectez-vous</RouterLink> pour laisser un commentaire.
          </p>

          <p v-if="commentError">{{ commentError }}</p>

          <div v-for="c in comments" :key="c.id" class="comment">
            <strong>{{ c.username ?? 'Anonyme' }}</strong>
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
.actions button.active {
  font-weight: bold;
  border: 2px solid black;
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