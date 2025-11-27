import { NextRequest, NextResponse } from 'next/server'
import { processUserMessage } from '../../../services/ai-agent.service'
import { sendWhatsAppMessage } from '../../../services/whatsapp.service'

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'my_secure_verify_token'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 })
  }
  return new NextResponse('Forbidden', { status: 403 })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Check if it's a message
    if (body.object === 'whatsapp_business_account') {
      const entry = body.entry?.[0]
      const changes = entry?.changes?.[0]
      const value = changes?.value
      const message = value?.messages?.[0]

      if (message && message.type === 'text') {
        const from = message.from // phone number
        const text = message.text.body

        console.log(`Received message from ${from}: ${text}`)

        // Process with AI
        const responseText = await processUserMessage(from, text)

        // Send reply
        await sendWhatsAppMessage(from, responseText)
      }
    }

    return NextResponse.json({ status: 'ok' })
  } catch (error) {
    console.error('Error processing webhook:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
