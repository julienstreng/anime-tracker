import { supabase } from './supabaseClient'

export async function getAnimes() {
  const { data, error } = await supabase.from('animes').select('*').order('id')

  if (error) throw new Error(error.message)
  return data
}

export function getPopularAnimes(animes) {
  return [...animes].sort((a, b) => b.rating - a.rating).slice(0, 4)
}

export function getRecentAnimes(animes) {
  return [...animes]
    .sort((a, b) => new Date(b.date_diffusion) - new Date(a.date_diffusion))
    .slice(0, 4)
}

export function getMostPopularAndRecentAnime(animes) {
  const recents = getRecentAnimes(animes)
  return [...recents].sort((a, b) => b.rating - a.rating)[0]
}

export async function getAnimeById(id) {
  const { data, error } = await supabase
    .from('animes')
    .select('*')
    .eq('id', id)
    .single()
  if (error) {
    console.error(error)
    return null
  }
  return data
}

export async function getEpisodesByAnime(animeId) {
  const { data, error } = await supabase
    .from('episodes')
    .select('*')
    .eq('anime_id', animeId)
    .order('number', { ascending: false })
  if (error) {
    console.error(error)
    return []
  }
  return data
}

export async function getCommentsByAnime(animeId) {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('anime_id', animeId)
    .order('created_at', { ascending: false })
  if (error) {
    console.error(error)
    return []
  }
  return data
}

export async function addComment({ animeId, userId, username, content }) {
  const { data, error } = await supabase
    .from('comments')
    .insert({ anime_id: animeId, user_id: userId, username, content })
    .select()
    .single()
  if (error) {
    console.error(error)
    return { error }
  }
  return { data }
}
