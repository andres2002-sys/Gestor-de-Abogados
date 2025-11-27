import { db, storage } from './firebaseClient'
import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc, query, orderBy } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import type { CaseItem } from '../types/case'

const CASES_COLLECTION = 'cases'

export async function createCase(data: CaseItem) {
  const col = collection(db, CASES_COLLECTION)
  const res = await addDoc(col, { ...data, createdAt: new Date().toISOString() })
  return { id: res.id }
}

export async function listCases() {
  const q = query(collection(db, CASES_COLLECTION), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }))
}

export async function getCase(id: string) {
  const d = await getDoc(doc(db, CASES_COLLECTION, id))
  if (!d.exists()) return null
  return { id: d.id, ...(d.data() as any) }
}

export async function updateCase(id: string, payload: Partial<CaseItem>) {
  const d = doc(db, CASES_COLLECTION, id)
  await updateDoc(d, { ...payload, updatedAt: new Date().toISOString() })
}

export async function deleteCase(id: string) {
  await deleteDoc(doc(db, CASES_COLLECTION, id))
}

export async function uploadDocument(caseId: string, file: File) {
  const key = `cases/${caseId}/${Date.now()}_${file.name}`
  const storageRef = ref(storage, key)
  await uploadBytes(storageRef, file)
  const url = await getDownloadURL(storageRef)
  return { name: file.name, url, id: key }
}
