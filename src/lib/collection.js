import { supabase } from './supabaseClient.js'

export async function getCollectionItem(userId, animeId) {
  const { data, error } = await supabase
    .from('collection_items')
    .select('*')
    .eq('user_id', userId)
    .eq('anime_id', animeId)
    .maybeSingle()
  if (error) {
    console.error(error)
    return null
  }
  return data
}

export async function saveCollectionItem(userId, animeId, changes) {
  const existing = await getCollectionItem(userId, animeId)

  const query = existing
    ? supabase.from('collection_items').update(changes).eq('id', existing.id)
    : supabase
        .from('collection_items')
        .insert({ user_id: userId, anime_id: animeId, ...changes })

  const { data, error } = await query.select().single()
  if (error) {
    console.error(error)
    return { error }
  }
  return { data }
}

export async function getUserCollection(userId) {
  const { data: items, error } = await supabase
    .from('collection_items')
    .select('*')
    .eq('user_id', userId)
  if (error) {
    console.error(error)
    return []
  }
  if (items.length === 0) return []

  const { data: animes, error: animesError } = await supabase
    .from('animes')
    .select('*')
    .in('id', items.map((i) => i.anime_id))
  if (animesError) {
    console.error(animesError)
    return []
  }

  return items
    .map((item) => ({ ...item, anime: animes.find((a) => a.id === item.anime_id) }))
    .filter((item) => item.anime)
}