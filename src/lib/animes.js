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