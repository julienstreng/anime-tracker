import { supabase } from './supabaseClient.js'

export async function signUp(email, password, username) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) return { error }

  if (data.user) {
    const { error: profileError } = await supabase
      .from('users')
      .insert({ id: data.user.id, username })
    if (profileError) return { error: profileError }
  }
  return { data }
}

export function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password })
}

export function signOut() {
  return supabase.auth.signOut()
}