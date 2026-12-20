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

      // Email déjà utilisé : Supabase renvoie un utilisateur sans identités
      if (data.user && data.user.identities?.length === 0) {
        throw new Error('Cet email est déjà utilisé. Connectez-vous plutôt.')
      }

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
    const message = error instanceof Error ? error.message : ''

    if (message.includes('already registered')) {
      errorMessage.value = 'Cet email est déjà utilisé. Connectez-vous plutôt.'
    } else if (message.includes('Invalid login credentials')) {
      errorMessage.value = 'Email ou mot de passe incorrect.'
    } else {
      errorMessage.value = message || 'Impossible de se connecter. Veuillez réessayer.'
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="page auth-page">
    <div class="auth-card">
      <h1>{{ title }}</h1>
      <p class="subtitle">
        {{ isSignUp ? 'Rejoignez Anime-Tracker pour suivre vos animes.' : 'Content de vous revoir.' }}
      </p>

      <form @submit.prevent="submit">
        <label v-if="isSignUp">
          <span>Pseudo</span>
          <input v-model="username" type="text" placeholder="Votre pseudo" required />
        </label>

        <label>
          <span>Email</span>
          <input v-model="email" type="email" placeholder="vous@exemple.fr" required />
        </label>

        <label>
          <span>Mot de passe</span>
          <input
            v-model="password"
            type="password"
            placeholder="6 caractères minimum"
            minlength="6"
            required
          />
        </label>

        <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
          {{ isSignUp ? "S'inscrire" : 'Se connecter' }}
        </button>
      </form>

      <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
      <p v-if="successMessage" class="message success">{{ successMessage }}</p>

      <p class="switch-mode">
        {{ isSignUp ? 'Vous avez déjà un compte ?' : 'Nouveau sur Anime-Tracker ?' }}
        <RouterLink :to="isSignUp ? '/login' : '/signup'">
          {{ isSignUp ? 'Se connecter' : 'Créer un compte' }}
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
}
.auth-card {
  width: 100%;
  max-width: 400px;
  margin-top: 2rem;
  padding: 2rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}
h1 {
  margin: 0 0 0.25rem;
  font-size: 1.6rem;
}
.subtitle {
  margin: 0 0 1.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.85rem;
  font-weight: 600;
}
input {
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg);
  font-family: inherit;
  font-size: 0.9rem;
}
input:focus {
  outline: none;
  border-color: var(--accent);
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.message {
  margin: 1rem 0 0;
  padding: 0.6rem 0.75rem;
  border-radius: 4px;
  font-size: 0.85rem;
}
.error {
  background: var(--accent-soft);
  color: var(--accent);
}
.success {
  background: var(--chip);
  color: var(--text);
}

.switch-mode {
  margin: 1.25rem 0 0;
  font-size: 0.85rem;
  text-align: center;
  color: var(--muted);
}
.switch-mode a {
  font-weight: 600;
}
</style>