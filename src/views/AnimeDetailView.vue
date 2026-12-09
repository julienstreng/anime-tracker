<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../lib/supabaseClient.js'

const route = useRoute()
const anime = ref(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  const { data, error: err } = await supabase
    .from('animes')
    .select('*')
    .eq('id', route.params.id)
    .single()

  if (err) error.value = 'Anime introuvable.'
  else anime.value = data
  loading.value = false
})
</script>

<template>
  <div class="page">
    <p v-if="loading">Chargement...</p>
    <p v-else-if="error">{{ error }}</p>

    <div v-else class="detail">
      <img :src="anime.image" :alt="anime.title" />
      <div class="infos">
        <h1>{{ anime.title }}</h1>
        <p>Studio : {{ anime.studio }}</p>
        <p>Diffusion : {{ anime.date_diffusion }}</p>
        <p>Statut : {{ anime.status }}</p>
        <p>Note : {{ anime.rating }}</p>
        <p>{{ anime.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail {
  display: flex;
  gap: 2rem;
}
.detail img {
  width: 300px;
  height: 420px;
  object-fit: cover;
  border: 1px solid black;
}
</style>