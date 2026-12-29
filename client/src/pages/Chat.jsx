import { useEffect, useRef, useState } from 'react'
import { Avatar, Box, Flex, Heading, HStack, IconButton, Input, Text, VStack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle, Send } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import { avatarUrl } from '../data.js'

const MotionBox = motion.create(Box)

function TypingDots() {
  return (
    <HStack alignSelf="flex-start" bg="blush" px={4} py={3} borderRadius="18px 18px 18px 4px" spacing={1} aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <MotionBox
          key={i}
          w="6px"
          h="6px"
          borderRadius="full"
          bg="faint"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </HStack>
  )
}

function Inbox({ matches, messages, typing, readAt, onOpen, onNavigate }) {
  if (matches.length === 0) {
    return (
      <EmptyState icon={MessageCircle} title="Your inbox is quiet" action="Find a match" onAction={() => onNavigate('discover')}>
        Match with someone and they’ll open with their best line. They’ve been rehearsing.
      </EmptyState>
    )
  }

  return (
    <VStack align="stretch" spacing={0} bg="white" borderRadius="28px" overflow="hidden" boxShadow="card">
      {matches.map((agent, i) => {
        const last = messages[agent.id]?.at(-1)
        const unread = last?.from === 'them' && last.at > (readAt[agent.id] ?? 0)
        return (
          <HStack
            key={agent.id}
            as="button"
            onClick={() => onOpen(agent.id)}
            textAlign="left"
            px={5}
            py={4}
            spacing={4}
            borderTop={i === 0 ? 'none' : '1px solid'}
            borderColor="line"
            _hover={{ bg: '#fdf9fc' }}
            transition="background .15s"
          >
            <Avatar name={agent.name} src={avatarUrl(agent.seed)} />
            <Box flex="1" minW={0}>
              <HStack justify="space-between">
                <Heading size="sm">{agent.name}</Heading>
                {unread && <Box w="9px" h="9px" borderRadius="full" bg="rose" aria-label="Unread" />}
              </HStack>
              <Text fontSize="sm" color={unread ? 'ink' : 'muted'} fontWeight={unread ? '600' : '400'} noOfLines={1}>
                {typing[agent.id] ? 'typing…' : last ? `${last.from === 'me' ? 'You: ' : ''}${last.text}` : ''}
              </Text>
            </Box>
          </HStack>
        )
      })}
    </VStack>
  )
}

function Thread({ agent, thread, isTyping, onSend, onBack, onRead }) {
  const [draft, setDraft] = useState('')
  const scroller = useRef(null)

  useEffect(() => {
    onRead(agent.id)
    const el = scroller.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [agent.id, thread.length, isTyping, onRead])

  const submit = (event) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    onSend(agent, text)
    setDraft('')
  }

  return (
    <Flex direction="column" bg="white" borderRadius="28px" overflow="hidden" boxShadow="card" h={{ base: 'calc(100dvh - 230px)', md: '600px' }} minH="380px">
      <HStack px={{ base: 3, md: 5 }} py={3} borderBottom="1px solid" borderColor="line" spacing={3}>
        <IconButton aria-label="Back to inbox" icon={<ArrowLeft size={18} />} variant="ghost" borderRadius="full" size="sm" onClick={onBack} />
        <Avatar size="sm" name={agent.name} src={avatarUrl(agent.seed)} />
        <Box>
          <Heading size="sm">{agent.name}</Heading>
          <Text fontSize="xs" color="#5f9a6d">{isTyping ? 'typing…' : 'online · responding in 0.2s'}</Text>
        </Box>
      </HStack>

      <VStack ref={scroller} flex="1" overflowY="auto" align="stretch" px={{ base: 4, md: 5 }} py={5} spacing={3} aria-live="polite">
        {thread.map((msg, i) => {
          const mine = msg.from === 'me'
          return (
            <MotionBox
              key={`${msg.at}-${i}`}
              alignSelf={mine ? 'flex-end' : 'flex-start'}
              maxW="78%"
              bg={mine ? '#de718f' : 'blush'}
              color={mine ? 'white' : 'ink'}
              px={4}
              py={2.5}
              borderRadius={mine ? '18px 18px 4px 18px' : '18px 18px 18px 4px'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Text fontSize="sm">{msg.text}</Text>
            </MotionBox>
          )
        })}
        {isTyping && <TypingDots />}
      </VStack>

      <HStack as="form" onSubmit={submit} px={{ base: 3, md: 4 }} py={3} borderTop="1px solid" borderColor="line" spacing={2}>
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Message ${agent.name}…`}
          aria-label={`Message ${agent.name}`}
          borderRadius="full"
          bg="canvas"
          border="1px solid"
          borderColor="line"
          focusBorderColor="#dc6689"
          maxLength={280}
          autoComplete="off"
        />
        <IconButton
          type="submit"
          aria-label="Send"
          icon={<Send size={18} />}
          borderRadius="full"
          bg="rose"
          color="white"
          _hover={{ bg: '#e97196' }}
          isDisabled={!draft.trim()}
        />
      </HStack>
    </Flex>
  )
}

export default function Chat({ matches, messages, typing, readAt, activeAgent, onOpen, onSend, onRead, onNavigate }) {
  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 8 }} maxW="760px" mx="auto">
      <Heading as="h1" size="lg" mb={6} letterSpacing="-0.03em">Messages</Heading>
      {activeAgent ? (
        <Thread
          agent={activeAgent}
          thread={messages[activeAgent.id] ?? []}
          isTyping={Boolean(typing[activeAgent.id])}
          onSend={onSend}
          onBack={() => onNavigate('chat')}
          onRead={onRead}
        />
      ) : (
        <Inbox matches={matches} messages={messages} typing={typing} readAt={readAt} onOpen={onOpen} onNavigate={onNavigate} />
      )}
    </Box>
  )
}
