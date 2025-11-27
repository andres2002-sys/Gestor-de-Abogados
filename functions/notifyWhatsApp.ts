import axios from 'axios'

// Cloud Functions stub for sending WhatsApp notifications
// In production this would run in Firebase Cloud Functions or another serverless environment

interface NotifyPayload {
  to: string
  text: string
}

export async function notifyWhatsApp(payload: NotifyPayload) {
  const base = process.env.WHATSAPP_API_BASE
  const token = process.env.WHATSAPP_API_TOKEN
  if (!base || !token) throw new Error('WhatsApp credentials not configured')

  await axios.post(`${base}/messages`, {
    messaging_product: 'whatsapp',
    to: payload.to,
    type: 'text',
    text: { body: payload.text },
  }, { headers: { Authorization: `Bearer ${token}` } })
}

// Example local invocation
if (require.main === module) {
  ;(async () => {
    try {
      await notifyWhatsApp({ to: '34123456789', text: 'Test desde notifyWhatsApp' })
      console.log('Sent test');
    } catch (err) {
      console.error(err)
    }
  })()
}
