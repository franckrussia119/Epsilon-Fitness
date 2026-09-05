import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, plan, goal, message } = body
    const token = process.env.TELEGRAM_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (token && chatId) {
      const text = `💪 EPSILON FITNESS - New Membership Inquiry\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nInterested Plan: ${plan || 'N/A'}\nGoal: ${goal || 'N/A'}\nMessage: ${message || 'None'}`
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      })
    }
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
