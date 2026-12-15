<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
import supabase from './lib/supabaseClient.js'
import { onMounted, ref } from 'vue'

const user = ref(null)

onMounted(async () => {
  const { data } = await supabase.auth.getUser()
  user.value = session?.user ?? null
})
</script>

<template>
  <NavBar />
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