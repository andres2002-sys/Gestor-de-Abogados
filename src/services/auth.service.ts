// Small auth service wrapper (client-only helpers)
import { auth } from './firebaseClient'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'

export async function register(email: string, password: string) {
  return await createUserWithEmailAndPassword(auth, email, password)
}

export async function login(email: string, password: string) {
  return await signInWithEmailAndPassword(auth, email, password)
}

export async function logout() {
  // Sign out client and clear server-side session cookie
  await signOut(auth)
  try {
    await fetch('/api/auth/logout', { method: 'POST' })
  } catch (e) {}
  return true
}
