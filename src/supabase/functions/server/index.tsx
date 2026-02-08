import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js'
import * as kv from './kv_store.tsx'

const app = new Hono()

app.use('*', logger(console.log))
app.use(
  '*',
  cors({
    origin: '*',
    allowHeaders: ['authorization', 'x-client-info', 'apikey', 'content-type'],
    allowMethods: ['GET', 'POST', 'OPTIONS'],
  })
)

const PREFIX = '/make-server-49c1fd0b'

// Routes
app.get(`${PREFIX}/health`, (c) => c.json({ ok: true }))

// Auth Signup
app.post(`${PREFIX}/signup`, async (c) => {
  const { email, password, name } = await c.req.json()
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  )
  
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    user_metadata: { name },
    email_confirm: true
  })

  if (error) return c.json({ error: error.message }, 400)
  
  // Initialize Profile
  const profile = {
    userId: data.user.id,
    name,
    tone: 'gentle',
    nourishModeDefault: false,
    goals: []
  }
  await kv.set(`profile:${data.user.id}`, profile)
  
  return c.json({ user: data.user })
})

// Protected routes middleware helper
const getUserId = async (req: any) => {
  const accessToken = req.header('Authorization')?.split(' ')[1]
  if (!accessToken) return null
  
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!
  )
  const { data: { user } } = await supabase.auth.getUser(accessToken)
  return user?.id || null
}

app.get(`${PREFIX}/profile`, async (c) => {
  const userId = await getUserId(c.req)
  if (!userId) return c.json({ error: 'Unauthorized' }, 401)
  
  const profile = await kv.get(`profile:${userId}`)
  return c.json(profile || {})
})

app.get(`${PREFIX}/today`, async (c) => {
  const userId = await getUserId(c.req)
  if (!userId) return c.json({ error: 'Unauthorized' }, 401)
  
  const date = c.req.query('date') || new Date().toISOString().split('T')[0]
  const checkin = await kv.get(`checkin:${userId}:${date}`)
  const profile = await kv.get(`profile:${userId}`)
  
  // Mock AI Plan for now
  const plan = {
    message: "Focus on feeling safe and satisfied today.",
    steps: ["Protein-rich breakfast", "10m grounding ritual"]
  }
  
  return c.json({ checkin, profile, plan })
})

// ADD THIS ROUTE
app.post(`${PREFIX}/chat`, async (c) => {
  const apiKey = Deno.env.get('GEMINI_API_KEY')
  if (!apiKey) return c.json({ error: 'Missing GEMINI_API_KEY' }, 500)

  const body = await c.req.json().catch(() => ({} as any))

  // Accept { prompt } OR { messages: [{ role: 'user'|'ai', text: string }] }
  const model = body.model || 'gemini-2.5-flash'
  const system = typeof body.system === 'string' ? body.system : undefined

  const messages = Array.isArray(body.messages) ? body.messages : null
  const prompt = typeof body.prompt === 'string' ? body.prompt : null

  const contents =
    messages?.map((m: any) => ({
      role: m.role === 'ai' ? 'model' : (m.role || 'user'),
      parts: [{ text: String(m.text ?? '') }],
    })) ??
    (prompt ? [{ role: 'user', parts: [{ text: prompt }] }] : [])

  if (!contents.length) {
    return c.json({ error: 'Provide {prompt} or {messages:[{role,text}]}' }, 400)
  }

  // Gemini REST generateContent endpoint :contentReference[oaicite:2]{index=2}
  const endpoint =
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent` +
    `?key=${encodeURIComponent(apiKey)}`

  const geminiRes = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      ...(system
        ? { systemInstruction: { role: 'user', parts: [{ text: system }] } }
        : {}),
      generationConfig: {
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.7,
        maxOutputTokens: typeof body.maxOutputTokens === 'number' ? body.maxOutputTokens : 512,
      },
    }),
  })

  const data = await geminiRes.json().catch(() => ({}))
  if (!geminiRes.ok) {
    return c.json(
      { error: 'Gemini API error', status: geminiRes.status, details: data },
      502
    )
  }

  const text =
    (data?.candidates?.[0]?.content?.parts || [])
      .map((p: any) => p?.text ?? '')
      .join('') || ''

  return c.json({ text })
})


app.post(`${PREFIX}/meals`, async (c) => {
  const userId = await getUserId(c.req)
  if (!userId) return c.json({ error: 'Unauthorized' }, 401)
  
  const meal = await c.req.json()
  const id = crypto.randomUUID()
  const timestamp = new Date().toISOString()
  
  await kv.set(`meal:${userId}:${id}`, { ...meal, id, timestamp })
  return c.json({ success: true, id })
})

app.post(`${PREFIX}/cravings/help`, async (c) => {
  const { type } = await c.req.json()
  // Mock AI logic for craving options
  const options = [
    { title: "Volume & Fiber", desc: `Pair your ${type} craving with fruit.` },
    { title: "Mindful Enjoyment", desc: "Savor a small portion slowly." },
    { title: "Redirection", desc: "Try a warm tea and wait 10 minutes." }
  ]
  return c.json({ options })
})

Deno.serve(app.fetch)
