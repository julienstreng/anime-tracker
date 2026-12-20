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
    comments.value.unshift(data) // l'ajoute en haut de la liste
    newComment.value = ''
  }
  isPosting.value = false
}

function initials(name) {
  const parts = (name ?? 'Anonyme').trim().split(/\s+/)
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0].slice(0, 2)).toUpperCase()
}

function timeAgo(date) {
  const days = Math.floor((Date.now() - new Date(date)) / 86400000)
  if (days <= 0) return "Aujourd'hui"
  if (days === 1) return 'Hier'
  if (days < 30) return `Il y a ${days} jours`
  return new Date(date).toLocaleDateString('fr-FR')
}
</script>

<template>
  <div class="page">
    <RouterLink to="/" class="back">← Retour à l'accueil</RouterLink>

    <p v-if="loading">Chargement...</p>
    <p v-else-if="!anime">Anime introuvable.</p>

    <div v-else class="layout">
      <aside>
        <img :src="anime.image" :alt="anime.title" class="cover" />

        <div class="box info">
          <h3>Informations</h3>
          <div class="row">
            <span>Épisodes</span><strong>{{ anime.nb_episodes }} ép.</strong>
          </div>
          <div class="row">
            <span>Statut</span><strong>{{ anime.status }}</strong>
          </div>
          <div class="row">
            <span>Studio</span><strong>{{ anime.studio }}</strong>
          </div>
          <div class="row">
            <span>Diffusion</span><strong>{{ anime.date_diffusion }}</strong>
          </div>
          <div class="row">
            <span>Note moyenne</span><strong class="accent">{{ anime.rating }} / 10</strong>
          </div>
        </div>
      </aside>

      <main>
        <div class="tags">
          <span v-for="g in genres" :key="g" class="chip">{{ g }}</span>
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
        <p v-if="!currentUser" class="hint">
          <RouterLink to="/login">Connectez-vous</RouterLink> pour gérer votre collection.
        </p>

        <section class="synopsis">
          <h2>Synopsis</h2>
          <p>{{ anime.description }}</p>
        </section>

        <section class="box">
          <div class="section-head">
            <h2>Derniers épisodes</h2>
            <span class="count">{{ episodes.length }} / {{ anime.nb_episodes }} disponibles</span>
          </div>

          <ul v-if="latestEpisodes.length" class="episodes">
            <li v-for="ep in latestEpisodes" :key="ep.id">
              <span class="ep-num">Ép. {{ ep.number }}</span>
              <span class="ep-title">{{ ep.title }}</span>
              <span class="ep-duration">{{ ep.duration }} min</span>
            </li>
          </ul>
          <p v-else class="empty">Aucun épisode pour le moment.</p>
        </section>

        <section class="box">
          <div class="section-head">
            <h2>Commentaires</h2>
            <span class="count">
              {{ comments.length }} commentaire{{ comments.length > 1 ? 's' : '' }}
            </span>
          </div>

          <form v-if="currentUser" class="comment-form" @submit.prevent="submitComment">
            <textarea
              v-model="newComment"
              placeholder="Partagez votre avis sur cet anime..."
              required
            ></textarea>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" :disabled="isPosting">
                Publier le commentaire
              </button>
            </div>
          </form>
          <p v-else class="hint">
            <RouterLink to="/login">Connectez-vous</RouterLink> pour laisser un commentaire.
          </p>

          <p v-if="commentError" class="error">{{ commentError }}</p>

          <div v-for="c in comments" :key="c.id" class="comment">
            <span class="avatar">{{ initials(c.username) }}</span>
            <div class="comment-body">
              <div class="comment-head">
                <strong>{{ c.username ?? 'Anonyme' }}</strong>
                <span class="date">{{ timeAgo(c.created_at) }}</span>
              </div>
              <p>{{ c.content }}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 1.25rem;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 2rem;
  align-items: start;
}

.cover {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: var(--radius);
  border: 1px solid var(--border);
}

.box {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin-top: 1.25rem;
}

.info h3 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.4rem 0;
  border-top: 1px solid var(--border);
  font-size: 0.8rem;
}
.row span {
  color: var(--muted);
}
.accent {
  color: var(--accent);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
h1 {
  margin: 0.75rem 0 1rem;
  font-size: 2.2rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
}
.actions button {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
}
.actions button:hover:not(:disabled) {
  border-color: var(--accent);
}
.actions button.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
.actions button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.hint {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.synopsis h2 {
  margin: 1.5rem 0 0.5rem;
  font-size: 1.1rem;
}
.synopsis p {
  margin: 0;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.75rem;
}
.section-head h2 {
  margin: 0;
  font-size: 1.1rem;
}
.count {
  font-size: 0.8rem;
  color: var(--muted);
  font-family: ui-monospace, monospace;
}

.episodes {
  list-style: none;
  margin: 0;
  padding: 0;
}
.episodes li {
  display: grid;
  grid-template-columns: 4rem 1fr auto;
  gap: 1rem;
  padding: 0.6rem 0;
  border-top: 1px solid var(--border);
  font-size: 0.9rem;
}
.ep-num {
  color: var(--accent);
  font-family: ui-monospace, monospace;
}
.ep-duration {
  color: var(--muted);
  font-family: ui-monospace, monospace;
}
.empty {
  margin: 0;
  color: var(--muted);
}

.comment-form textarea {
  width: 100%;
  min-height: 90px;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg);
  font-family: inherit;
  resize: vertical;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.error {
  color: var(--accent);
  font-size: 0.85rem;
}

.comment {
  display: flex;
  gap: 0.75rem;
  padding: 1rem 0 0;
  margin-top: 1rem;
  border-top: 1px solid var(--border);
}
.avatar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 700;
}
.comment-body {
  flex: 1;
}
.comment-head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.85rem;
}
.date {
  color: var(--muted);
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
}
.comment-body p {
  margin: 0.25rem 0 0;
  font-size: 0.9rem;
}

@media (max-width: 800px) {
  .layout {
    grid-template-columns: 1fr;
  }
  aside {
    max-width: 260px;
  }
}
</style>