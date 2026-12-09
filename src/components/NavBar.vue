<template>
  <nav class="navbar">
    <RouterLink to="/" class="logo">Anime Tracker</RouterLink>
    <div class="links">
      <RouterLink to="/">Accueil</RouterLink>
      <RouterLink to="/collection">Ma collection</RouterLink>
      <RouterLink to="/profile">Profil</RouterLink>
      <RouterLink to="/login">Connexion</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid black;
}
.links {
  display: flex;
  gap: 1rem;
}
</style>