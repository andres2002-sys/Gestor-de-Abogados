import axios from 'axios'
import { db } from './firebaseClient'
import { collection, query, where, getDocs } from 'firebase/firestore'

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions'
const OPENAI_KEY = process.env.OPENAI_API_KEY || ''

export async function processUserMessage(phone: string, message: string) {
  // 1. Retrieve context (open cases for this phone)
  // Assuming 'clientId' in cases stores the phone number or email. 
  // For this demo, we'll assume clientId matches phone or we search by a 'phone' field if we added it.
  // Let's assume clientId IS the phone for simplicity in this MVP.

  let context = ""
  try {
    const q = query(collection(db, 'cases'), where('clientId', '==', phone))
    const snap = await getDocs(q)
    if (!snap.empty) {
      const cases = snap.docs.map(d => {
        const data = d.data()
        return `- Caso ID: ${d.id}, Título: ${data.title}, Estado: ${data.state}`
      }).join('\n')
      context = `El usuario tiene los siguientes casos activos:\n${cases}`
    } else {
      context = "El usuario no tiene casos registrados con este número."
    }
  } catch (e) {
    console.error("Error fetching context", e)
  }

  // 2. Call LLM
  const systemPrompt = `
    Eres un asistente virtual para un despacho de abogados. 
    Tu objetivo es ayudar al cliente con información sobre sus casos.
    Usa el siguiente contexto sobre los casos del usuario para responder:
    ${context}
    
    Si el usuario pregunta algo fuera de tus conocimientos, indica que un abogado le contactará pronto.
    Sé profesional, amable y conciso.
  `

  if (!OPENAI_KEY) {
    return "Lo siento, el servicio de IA no está configurado. Un humano te atenderá pronto."
  }

  try {
    const payload = {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
    }
    const res = await axios.post(OPENAI_URL, payload, { headers: { Authorization: `Bearer ${OPENAI_KEY}` } })
    return res.data.choices[0].message.content
  } catch (error) {
    console.error("OpenAI Error", error)
    return "Hubo un error procesando tu solicitud. Por favor intenta más tarde."
  }
}
