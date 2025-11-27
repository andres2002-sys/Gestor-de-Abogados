// Example Firebase Cloud Function (TypeScript) that would listen to case updates and notify WhatsApp.
// This file is a sample for deployment to Firebase Cloud Functions (server side). It is not executed by Next.js.

import * as functions from 'firebase-functions'
import axios from 'axios'

const WH_BASE = process.env.WHATSAPP_API_BASE
const WH_TOKEN = process.env.WHATSAPP_API_TOKEN

export const onCaseUpdate = functions.firestore
  .document('cases/{caseId}')
  .onUpdate(async (change, context) => {
    const after = change.after.data()
    const before = change.before.data()

    // Example: notify on state change
    if (before?.state !== after?.state && after?.clientPhone) {
      const to = after.clientPhone
      const message = `El estado de su caso ${after.title} ha cambiado a: ${after.state}`
      if (WH_BASE && WH_TOKEN) {
        await axios.post(`${WH_BASE}/messages`, {
          messaging_product: 'whatsapp',
          to, type: 'text', text: { body: message }
        }, { headers: { Authorization: `Bearer ${WH_TOKEN}` } })
      }
    }
  })
