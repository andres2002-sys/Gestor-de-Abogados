/* Server-only admin helper. This file uses firebase-admin and must run on the server
   (not in the browser). It reads service account credentials from environment
   variables. You must set FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY
   and FIREBASE_ADMIN_PROJECT_ID in your hosting environment (Vercel secret or .env.local
   for local testing). Install firebase-admin to use this helper (see README).
*/

import type { DecodedIdToken } from 'firebase-admin/auth'

let adminApp: any | null = null
let adminAuth: any | null = null
let adminFirestore: any | null = null

export async function initAdmin() {
  if (adminApp) return { auth: adminAuth, firestore: adminFirestore }

  // Dynamic import so client bundles won't include firebase-admin
  const admin = await import('firebase-admin')

  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID

  if (!clientEmail || !privateKey || !projectId) {
    throw new Error('Missing Firebase Admin credentials in environment')
  }

  // Private key in env may contain literal `\n` newlines — convert them
  const formattedKey = privateKey.replace(/\\n/g, '\n')

  adminApp = admin.initializeApp({
    credential: admin.credential.cert({
      clientEmail,
      privateKey: formattedKey,
      projectId,
    }),
    projectId,
  })

  adminAuth = adminApp.auth()
  adminFirestore = adminApp.firestore()

  return { auth: adminAuth, firestore: adminFirestore }
}

export async function setUserRole(uid: string, role: string) {
  const { auth } = await initAdmin()
  await auth.setCustomUserClaims(uid, { role })
}

export async function getUserByEmail(email: string) {
  const { auth } = await initAdmin()
  try {
    return await auth.getUserByEmail(email)
  } catch (err) {
    return null
  }
}

export async function createInvite(email: string, role: string) {
  const { firestore } = await initAdmin()
  const token = Math.random().toString(36).slice(2, 10)
  const doc = await firestore.collection('invites').add({
    email,
    role,
    token,
    used: false,
    createdAt: new Date().toISOString(),
  })
  return { id: doc.id, token }
}

export async function redeemInvite(token: string) {
  const { firestore } = await initAdmin()
  const q = await firestore.collection('invites').where('token', '==', token).limit(1).get()
  if (q.empty) return null
  const doc = q.docs[0]
  const data = doc.data()
  if (data.used) return null
  // mark used
  await doc.ref.update({ used: true, usedAt: new Date().toISOString() })
  return data
}
