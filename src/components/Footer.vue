<template>
  <footer class="footer">
    <p>Anime-Tracker — Suivez vos séries animées avec clarté.</p>
    <nav>
      <RouterLink to="/">Accueil</RouterLink>
      <RouterLink to="/profile">Mon profil</RouterLink>
    </nav>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  margin-top: 2rem;
  border-top: 1px solid var(--border);
  font-size: 0.8rem;
  color: var(--muted);
}
.footer p {
  margin: 0;
}
nav {
  display: flex;
  gap: 1rem;
}
nav a {
  color: var(--text);
  font-weight: 600;
  text-decoration: none;
}
</style>