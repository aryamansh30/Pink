import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js'
import * as kv from './kv_store.tsx'

const app = new Hono()

app.use('*', logger(console.log))
app.use('*', cors())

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
