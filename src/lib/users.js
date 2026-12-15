import { supabase } from './supabaseClient.js'

export async function getUserByEmail(email) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email.trim().toLowerCase())
    .maybeSingle()

  if (error) {
    console.error(error)
    return null
  }
  return data
}