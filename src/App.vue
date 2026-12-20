<script setup>
import { onMounted, onUnmounted, provide, ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
import { supabase } from './lib/supabaseClient.js'

const router = useRouter()

const user = ref(null)
let authSubscription

async function logout() {
  await supabase.auth.signOut()
  router.push('/')
}

onMounted(() => {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user ?? null
  })
  authSubscription = data.subscription
})

onUnmounted(() => {
  authSubscription?.unsubscribe()
})

// disponible dans les autres pages avec inject('authUser')
provide('authUser', user)
</script>

<template>
  <NavBar :user="user" @logout="logout" />
  <main>
    <RouterView />
  </main>
  <Footer />
</template>

<style>
:root {
  --bg: #faf7f3;
  --surface: #ffffff;
  --text: #3a2d2a;
  --muted: #7a6a64;
  --accent: #9b2f23;
  --accent-soft: #f6e3df;
  --border: #ecd5cf;
  --chip: #f1ece6;
  --radius: 6px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
}

img {
  display: block;
  max-width: 100%;
}

h1,
h2,
h3 {
  line-height: 1.2;
}

a {
  color: var(--accent);
}

button {
  font-family: inherit;
  cursor: pointer;
}

/* Boutons et étiquettes réutilisables partout */
.btn {
  display: inline-block;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: 1px solid var(--accent);
  text-decoration: none;
  cursor: pointer;
}
.btn-primary {
  background: var(--accent);
  color: #fff;
}
.btn-outline {
  background: transparent;
  color: var(--accent);
}
.chip {
  display: inline-block;
  background: var(--chip);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.1rem 0.7rem;
  font-size: 0.75rem;
}
</style>