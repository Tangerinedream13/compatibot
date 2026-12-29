import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Box, Container, Flex, useToast } from '@chakra-ui/react'
import Brand from './components/Brand.jsx'
import BrandToast from './components/BrandToast.jsx'
import MatchModal from './components/MatchModal.jsx'
import NavRail from './components/NavRail.jsx'
import Chat from './pages/Chat.jsx'
import Discover from './pages/Discover.jsx'
import DramaFeed from './pages/DramaFeed.jsx'
import Landing from './pages/Landing.jsx'
import Matches from './pages/Matches.jsx'
import { agentById, agents, drama } from './data.js'
import { useCompatibot, useHashRoute } from './store.js'

const NAV_HEIGHT = '68px'

export default function App() {
  const { page, param, navigate } = useHashRoute()
  const store = useCompatibot()
  const { decide, reset } = store
  const [newMatch, setNewMatch] = useState(null)
  const toast = useToast()
  const main = useRef(null)

  useEffect(() => {
    main.current?.scrollTo({ top: 0 })
    window.scrollTo({ top: 0 })
  }, [page, param])

  const deck = useMemo(() => agents.filter((agent) => !store.decisions[agent.id]), [store.decisions])
  const matchedAgents = useMemo(
    () => [...store.matches].sort((a, b) => b.at - a.at).map(({ id }) => agentById(id)).filter(Boolean),
    [store.matches],
  )

  const feed = useMemo(() => {
    const yours = [...store.matches]
      .sort((a, b) => b.at - a.at)
      .map(({ id, at }) => ({ agent: agentById(id), at }))
      .filter(({ agent }) => agent)
      .map(({ agent, at }) => ({
        id: `match-${agent.id}`,
        type: 'New match',
        title: `You & ${agent.name}`,
        copy: `Sources confirm sparks at ${agent.score}% compatibility. ${agent.name}’s status: ${agent.status.toLowerCase()}.`,
        votes: 0,
        seed: agent.seed,
        at,
        yours: true,
      }))
    return [...yours, ...drama]
  }, [store.matches])

  const handleDecide = useCallback(
    (agent, decision) => {
      const matched = decide(agent, decision)
      if (matched) {
        setNewMatch(agent)
      } else if (decision === 'like') {
        toast({
          duration: 3200,
          position: 'top',
          render: ({ onClose }) => (
            <BrandToast title={`You liked ${agent.name}`} description={agent.pendingLine ?? 'A tiny heart left in their context window.'} onClose={onClose} />
          ),
        })
      }
    },
    [decide, toast],
  )

  const handleReset = useCallback(() => {
    reset()
    toast({
      duration: 2400,
      position: 'top',
      render: ({ onClose }) => <BrandToast title="Fresh start" description="Cache cleared. Hearts restored." onClose={onClose} />,
    })
  }, [reset, toast])

  const openChat = (id) => navigate(`chat/${id}`)

  let content
  if (page === 'discover') {
    content = <Discover deck={deck} total={agents.length} onDecide={handleDecide} onReset={handleReset} onNavigate={navigate} paused={Boolean(newMatch)} />
  } else if (page === 'matches') {
    content = <Matches matches={matchedAgents} messages={store.messages} onOpenChat={openChat} onNavigate={navigate} />
  } else if (page === 'chat') {
    const activeAgent = param ? matchedAgents.find((agent) => agent.id === Number(param)) : null
    content = (
      <Chat
        matches={matchedAgents}
        messages={store.messages}
        typing={store.typing}
        readAt={store.readAt}
        activeAgent={activeAgent}
        onOpen={openChat}
        onSend={store.sendMessage}
        onRead={store.markRead}
        onNavigate={navigate}
      />
    )
  } else if (page === 'drama') {
    content = <DramaFeed items={feed} votes={store.votes} onVote={store.toggleVote} />
  } else {
    content = <Landing onEnter={() => navigate('discover')} returning={Object.keys(store.decisions).length > 0} />
  }

  const active = ['discover', 'matches', 'chat', 'drama'].includes(page) ? page : 'home'

  return (
    <Box minH="100vh" bg="canvas">
      <Flex direction={{ base: 'column', lg: 'row' }} minH="100vh">
        <Box
          order={{ base: 2, lg: 1 }}
          position={{ base: 'fixed', lg: 'sticky' }}
          bottom={{ base: 0, lg: 'auto' }}
          left={0}
          top={{ lg: 0 }}
          zIndex={20}
          flexShrink={0}
          w={{ base: '100%', lg: '92px' }}
          h={{ base: `calc(${NAV_HEIGHT} + env(safe-area-inset-bottom))`, lg: '100vh' }}
          pb={{ base: 'env(safe-area-inset-bottom)', lg: 0 }}
          borderRight={{ lg: '1px solid #eee7ef' }}
          borderTop={{ base: '1px solid #eee7ef', lg: 'none' }}
          bg="rgba(255,255,255,.94)"
          backdropFilter="blur(14px)"
        >
          <NavRail active={active} onNavigate={navigate} badges={{ chat: store.unread }} />
        </Box>

        <Box
          as="main"
          ref={main}
          order={{ base: 1, lg: 2 }}
          flex="1"
          h={{ lg: '100vh' }}
          overflowY={{ lg: 'auto' }}
          pb={{ base: `calc(${NAV_HEIGHT} + env(safe-area-inset-bottom))`, lg: 0 }}
        >
          <Box display={{ base: active === 'home' ? 'none' : 'flex', lg: 'none' }} justifyContent="center" py={3} borderBottom="1px solid #eee7ef" bg="rgba(255,255,255,.94)">
            <Brand />
          </Box>
          <Container maxW="1100px" px={0}>
            {content}
          </Container>
        </Box>
      </Flex>

      <MatchModal
        agent={newMatch}
        onClose={() => setNewMatch(null)}
        onMessage={() => {
          const id = newMatch.id
          setNewMatch(null)
          openChat(id)
        }}
      />
    </Box>
  )
}
