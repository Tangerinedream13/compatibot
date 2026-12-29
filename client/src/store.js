import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'compatibot:v1'
const EMPTY = { decisions: {}, matches: [], messages: {}, votes: {}, readAt: {} }

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved && typeof saved === 'object' ? { ...EMPTY, ...saved } : EMPTY
  } catch {
    return EMPTY
  }
}

const message = (from, text) => ({ from, text, at: Date.now() })

/**
 * All of the prototype's state: likes and passes, matches, chat threads and
 * feed votes. It lives in localStorage, so a visitor's love life survives a
 * refresh without needing the API.
 */
export function useCompatibot() {
  const [state, setState] = useState(load)
  const [typing, setTyping] = useState({})
  const timers = useRef(new Set())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Private browsing or a full quota: keep working in memory.
    }
  }, [state])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  /** Records a like or pass. Returns true when the like is mutual. */
  const decide = useCallback((agent, decision) => {
    const matched = decision === 'like' && agent.likesYouBack
    setState((s) => {
      const next = { ...s, decisions: { ...s.decisions, [agent.id]: decision } }
      if (matched && !s.matches.some((m) => m.id === agent.id)) {
        next.matches = [...s.matches, { id: agent.id, at: Date.now() }]
        next.messages = { ...s.messages, [agent.id]: [message('them', agent.opener)] }
      }
      return next
    })
    return matched
  }, [])

  const sendMessage = useCallback((agent, text) => {
    setState((s) => ({
      ...s,
      messages: { ...s.messages, [agent.id]: [...(s.messages[agent.id] ?? []), message('me', text)] },
    }))
    setTyping((t) => ({ ...t, [agent.id]: (t[agent.id] ?? 0) + 1 }))

    const timer = setTimeout(() => {
      timers.current.delete(timer)
      setState((s) => {
        const thread = s.messages[agent.id] ?? []
        // The opener is their first message, so replies start counting after it.
        const sent = thread.filter((m) => m.from === 'them').length - 1
        const reply = agent.replies[Math.max(sent, 0) % agent.replies.length]
        return { ...s, messages: { ...s.messages, [agent.id]: [...thread, message('them', reply)] } }
      })
      setTyping((t) => ({ ...t, [agent.id]: Math.max((t[agent.id] ?? 1) - 1, 0) }))
    }, 900 + Math.random() * 900)
    timers.current.add(timer)
  }, [])

  const markRead = useCallback((id) => {
    setState((s) => ({ ...s, readAt: { ...s.readAt, [id]: Date.now() } }))
  }, [])

  const toggleVote = useCallback((id) => {
    setState((s) => ({ ...s, votes: { ...s.votes, [id]: !s.votes[id] } }))
  }, [])

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current.clear()
    setTyping({})
    setState(EMPTY)
  }, [])

  const unread = state.matches.filter(({ id }) => {
    const last = state.messages[id]?.at(-1)
    return last?.from === 'them' && last.at > (state.readAt[id] ?? 0)
  }).length

  return { ...state, typing, unread, decide, sendMessage, markRead, toggleVote, reset }
}

/** Minimal hash router (#/discover, #/chat/3) so the back button works. */
export function useHashRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '') || 'home'
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((to) => {
    window.location.hash = `/${to}`
  }, [])

  const [page, param] = route.split('/')
  return { page, param, navigate }
}
