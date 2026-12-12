import { supabase } from './supabaseClient'

// const restaurantFields = ['name', 'mark', 'hours', 'rating', 'status', 'color', 'logo', 'image']

// function toRestaurantPayload(restaurant) {
//  return Object.fromEntries(
//   restaurantFields.map((field) => [field, String(restaurant[field] ?? '').trim()]),
//  )
// }

export async function getAnimes() {
  const { data, error } = await supabase.from('animes').select('*').order('id')

  if (error) throw new Error(error.message)
  return data
}

export function getPopularAnimes(animes) {
  return [...animes].sort((a, b) => b.rating - a.rating).slice(0, 5)
}

export function getRecentAnimes(animes) {
  return [...animes]
    .sort((a, b) => new Date(b.date_diffusion) - new Date(a.date_diffusion))
    .slice(0, 5)
}

export function getMostPopularAndRecentAnime(animes) {
  const recents = getRecentAnimes(animes)
  return [...recents].sort((a, b) => b.rating - a.rating)[0]
}
