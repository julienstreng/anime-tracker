<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '../lib/supabaseClient.js'

const router = useRouter()
const route = useRoute()

const isSignUp = computed(() => route.path === '/signup')
const title = computed(() => (isSignUp.value ? 'Créer un compte' : 'Connexion'))

const email = ref('')
const password = ref('')
const username = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const isSubmitting = ref(false)

async function submit() {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    if (isSignUp.value) {
      const { data, error } = await supabase.auth.signUp({
        email: email.value.trim(),
        password: password.value,
        options: { data: { username: username.value.trim() } },
      })
      if (error) throw error

      if (!data.session) {
        successMessage.value = 'Vérifiez votre boîte mail pour confirmer votre compte.'
        return
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.value.trim(),
        password: password.value,
      })
      if (error) throw error
    }

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/')
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'Impossible de se connecter. Veuillez réessayer.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="page">
    <h1>{{ title }}</h1>

    <form @submit.prevent="submit">
      <input v-if="isSignUp" v-model="username" type="text" placeholder="Pseudo" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <input
        v-model="password"
        type="password"
        placeholder="Mot de passe (6 caractères min.)"
        minlength="6"
        required
      />

      <button type="submit" :disabled="isSubmitting">
        {{ title }}
      </button>
    </form>

    <p v-if="errorMessage">{{ errorMessage }}</p>
    <p v-if="successMessage">{{ successMessage }}</p>

    <p class="switch-mode">
      {{ isSignUp ? 'Vous avez déjà un compte ?' : 'Nouveau sur AnimeTracker ?' }}
      <RouterLink :to="isSignUp ? '/login' : '/signup'">
        {{ isSignUp ? 'Se connecter' : 'Créer un compte' }}
      </RouterLink>
    </p>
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