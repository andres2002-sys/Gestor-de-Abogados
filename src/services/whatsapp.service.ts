import axios from 'axios'

const WH_API_BASE = process.env.NEXT_PUBLIC_WHATSAPP_API_BASE || 'https://graph.facebook.com/v17.0'
const WH_TOKEN = process.env.NEXT_PUBLIC_WHATSAPP_TOKEN || ''
const WH_PHONE_ID = process.env.NEXT_PUBLIC_WHATSAPP_PHONE_ID || ''

export async function sendWhatsAppMessage(phone: string, text: string) {
  if (!WH_TOKEN || !WH_PHONE_ID) {
    console.warn('WhatsApp credentials not configured')
    return
  }

  const url = `${WH_API_BASE}/${WH_PHONE_ID}/messages`
  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: phone,
    type: 'text',
    text: { body: text },
  }

  try {
    const res = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${WH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    })
    return res.data
  } catch (error: any) {
    console.error('Error sending WhatsApp message:', error.response?.data || error.message)
    throw error
  }
}
