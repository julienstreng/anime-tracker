<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signIn, signUp } from '../lib/auth.js'

const router = useRouter()

const isSignUp = ref(false)
const email = ref('')
const password = ref('')
const username = ref('')
const error = ref('')

async function handleSubmit() {
  error.value = ''

  const { error: err } = isSignUp.value
    ? await signUp(email.value, password.value, username.value)
    : await signIn(email.value, password.value)

  if (err) error.value = err.message
  else router.push('/')
}
</script>

<template>
  <div class="page">
    <h1>{{ isSignUp ? 'Créer un compte' : 'Connexion' }}</h1>

    <form @submit.prevent="handleSubmit">
      <input v-if="isSignUp" v-model="username" type="text" placeholder="Pseudo" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Mot de passe (6 caractères min.)" required />

      <button type="submit">{{ isSignUp ? "S'inscrire" : 'Se connecter' }}</button>
    </form>

    <p v-if="error">{{ error }}</p>

    <button type="button" @click="isSignUp = !isSignUp">
      {{ isSignUp ? 'Déjà un compte ? Se connecter' : 'Pas de compte ? Créer un compte' }}
    </button>
  </div>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 300px;
}
</style>