<script setup>
import { ref, onMounted, inject } from 'vue'
import { getUserByEmail } from '../lib/users.js'

const user = inject('authUser')

const profile = ref({
  username: 'OnePieceFan',
  first_name: 'Monkey D.',
  last_name: 'Luffy',
  bio: 'Jadore les animes jen regarde des animes depuis toujours.',
  city: 'Tokyo',
  country: 'Japon',
  role: 'user',
})


onMounted(async () => {
  if (!user.value) { // si l'utilisateur n'est pas connecté, on peut rediriger vers la page de connexion ou afficher un message d'erreur
    console.error('Utilisateur non connecté')

  }
  else {
  const userData = await getUserByEmail(user.value.email)
  profile.value = userData
  }
})

const stats = ref({
  watched: 12,
  saved: 5,
  favorites: 3,
})
</script>

<template>
  <div class="page">
    <h1>Mon profil</h1>

    <section class="card">
      <h2>@{{ profile.username }}</h2>
      <p>{{ profile.first_name }} {{ profile.last_name }}</p>
      <p>{{ profile.city }}, {{ profile.country }}</p>
      <p>{{ profile.bio }}</p>
    </section>

    <section>
      <h2>Ma collection</h2>
      <div class="stats">
        <div class="card">
          <strong>{{ stats.watched }}</strong>
          <p>Vus</p>
        </div>
        <div class="card">
          <strong>{{ stats.saved }}</strong>
          <p>À voir</p>
        </div>
        <div class="card">
          <strong>{{ stats.favorites }}</strong>
          <p>Favoris</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid black;
  padding: 1rem;
  margin-bottom: 1rem;
}
.stats {
  display: flex;
  gap: 1rem;
}
.stats .card {
  min-width: 100px;
  text-align: center;
}
</style>