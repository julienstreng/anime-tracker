<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
import { supabase } from './lib/supabaseClient.js'
import { onMounted, ref, onUnmounted, provide } from 'vue'

const user = ref(null)
let authSubscription

async function logout() {
  // authError.value = ''
  const { error } = await supabase.auth.signOut()
 // if (error) authError.value = error.message
}

onMounted(() => {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user ?? null
   // authError.value = ''
  })

   authSubscription = data.subscription
})

onUnmounted(() => {
  authSubscription?.unsubscribe()
})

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
.page {
  padding: 1rem 2rem;
}

:root {
  --bg: #faf7f3;
  --text: #3a2d2a;
  --accent: #9b2f23;
  --border: #ecd5cf;
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, sans-serif;
}
</style>