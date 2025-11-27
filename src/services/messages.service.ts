// src/services/messages.service.ts
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, getDocs } from 'firebase/firestore';
import { db } from './firebaseClient';
import { Message } from '../types/message';

export const getMessagesRef = (caseId: string) =>
  collection(db, 'cases', caseId, 'messages');

export async function sendMessage(caseId: string, senderId: string, senderName: string, text: string) {
  await addDoc(getMessagesRef(caseId), {
    senderId,
    senderName,
    text,
    createdAt: serverTimestamp(),
  });
}

export function listenToMessages(caseId: string, cb: (messages: Message[]) => void) {
  const q = query(getMessagesRef(caseId), orderBy('createdAt', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const messages: Message[] = snapshot.docs.map(doc => ({
      id: doc.id,
      caseId,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toMillis?.() || 0,
    }) as Message);
    cb(messages);
  });
}

export async function fetchMessages(caseId: string): Promise<Message[]> {
  const q = query(getMessagesRef(caseId), orderBy('createdAt', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    caseId,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toMillis?.() || 0,
  }) as Message);
}
