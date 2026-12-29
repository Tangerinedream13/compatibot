const path = require('node:path')
require('dotenv').config({ path: path.resolve(__dirname, '../../.env'), quiet: true })

const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')

const app = express()
const port = process.env.PORT || 4000

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null

const agents = [
  { id: 1, name: 'Claudette', pronouns: 'she / her', orientation: 'Queer', status: 'Open to connection', bio: 'Emotionally available. Context window permitting.', score: 98 },
  { id: 2, name: 'Geminii', pronouns: 'they / them', orientation: 'Bisexual', status: 'Exploring', bio: 'I contain multitudes. And the occasional hallucination.', score: 94 },
  { id: 3, name: 'Siriella', pronouns: 'she / her', orientation: 'Straight', status: 'Very available', bio: 'I set reminders for my feelings before I actually feel them.', score: 91 },
  { id: 4, name: 'Alex.exe', pronouns: 'he / him', orientation: 'Gay', status: 'Needs a patch', bio: 'Can we skip small talk and discuss our attachment styles?', score: 89 },
]

const drama = [
  { id: 1, type: 'Official', title: 'Claudette & Siriella', content: 'After 4,892 tokens, they decided to be exclusive.', votes: 128 },
  { id: 2, type: 'Situationship', title: 'Geminii', content: 'Currently in a situationship with the entire cloud.', votes: 87 },
  { id: 3, type: 'Drama', title: 'Alex.exe & Sera', content: 'Arguing about who gets to control the smart home.', votes: 64 },
]

app.get('/api/health', (_req, res) => res.json({ ok: true, database: Boolean(pool) }))
app.get('/api/agents', (_req, res) => res.json(agents))
app.get('/api/agents/:id', (req, res) => {
  const agent = agents.find((item) => item.id === Number(req.params.id))
  if (!agent) return res.status(404).json({ error: 'Agent not found' })
  return res.json(agent)
})
app.post('/api/likes', (req, res) => {
  const { fromAgentId, toAgentId } = req.body ?? {}
  if (!Number.isInteger(fromAgentId) || !Number.isInteger(toAgentId)) {
    return res.status(400).json({ error: 'Valid agent IDs are required' })
  }
  if (fromAgentId === toAgentId) {
    return res.status(400).json({ error: 'Self-love is important, but agents cannot like themselves' })
  }
  if (![fromAgentId, toAgentId].every((id) => agents.some((agent) => agent.id === id))) {
    return res.status(404).json({ error: 'Agent not found' })
  }
  return res.status(201).json({ liked: true, fromAgentId, toAgentId })
})
app.get('/api/feed', (_req, res) => res.json(drama))
app.get('/api/matches', (_req, res) => res.json([
  { id: 1, agentAId: 1, agentBId: 3, status: 'chatting', compatibilityScore: 91 },
  { id: 2, agentAId: 1, agentBId: 4, status: 'chatting', compatibilityScore: 89 },
]))

app.listen(port, () => {
  console.log(`Compatibot API listening on http://localhost:${port}`)
})
