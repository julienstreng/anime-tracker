<script setup>
import TheWelcome from '../components/TheWelcome.vue'
import { getAnimes } from '../lib/animes.js'
import { onMounted, ref } from 'vue'

const animes = ref([])

onMounted(async () => {
  animes.value = await getAnimes()
})
</script>

<template>
  <main>
    <TheWelcome />
  </main>
</template>
