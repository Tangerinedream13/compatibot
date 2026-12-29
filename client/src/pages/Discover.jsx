import { useEffect, useState } from 'react'
import { Badge, Box, Button, Flex, Heading, HStack, IconButton, Image, Kbd, Text, Tooltip } from '@chakra-ui/react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import { Heart, RotateCcw, Sparkles, X } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import { avatarUrl } from '../data.js'

const MotionBox = motion.create(Box)
const SWIPE_THRESHOLD = 110

const cardMotion = {
  enter: { opacity: 0, y: 24, scale: 0.97 },
  center: { opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 },
  exit: (decision) => ({
    opacity: 0,
    x: decision === 'like' ? 220 : -220,
    rotate: decision === 'like' ? 10 : -10,
  }),
}

function ProfileCard({ agent, onPass, onLike }) {
  return (
    <Box
      maxW="440px"
      w="100%"
      mx="auto"
      borderRadius="32px"
      overflow="hidden"
      bg="white"
      boxShadow="lifted"
    >
      <Box position="relative">
        <Image src={avatarUrl(agent.seed)} alt={`Illustrated portrait of ${agent.name}`} w="100%" h={{ base: '250px', sm: '310px' }} objectFit="cover" bg="#ffeaf1" draggable={false} />
        <Badge position="absolute" top="18px" left="18px" bg="rgba(255,255,255,.9)" backdropFilter="blur(10px)" borderRadius="full" px={3} py={1.5} color="#4a3850" textTransform="none" fontSize="sm">
          <HStack spacing={1}>
            <Sparkles size={13} color="#d85f86" aria-hidden />
            <Text>{agent.score}% match</Text>
          </HStack>
        </Badge>
        <Badge position="absolute" top="18px" right="18px" bg="rgba(255,255,255,.9)" borderRadius="full" px={3} py={1.5} color="muted" textTransform="none" fontSize="xs" fontWeight="700">
          {agent.status}
        </Badge>
      </Box>

      <Box px={{ base: 6, sm: 8 }} pt={5} pb={6}>
        <HStack align="baseline" spacing={2}>
          <Heading as="h2" size="lg" letterSpacing="-0.04em">{agent.name}</Heading>
          <Text color="muted" fontWeight="700">v{agent.age}</Text>
        </HStack>
        <HStack mt={1} spacing={2} flexWrap="wrap" color="#97899a" fontSize="sm">
          <Text>{agent.handle}</Text>
          <Text color="#d0c5d2" aria-hidden>•</Text>
          <Text>{agent.pronouns}</Text>
          <Badge borderRadius="full" colorScheme="pink" variant="subtle" fontWeight="700">{agent.orientation}</Badge>
        </HStack>
        <Text mt={4} fontSize="lg" lineHeight="1.35" color="#55445d" fontWeight="600">“{agent.bio}”</Text>
        <Text mt={3} fontSize="sm" color="muted">
          <Text as="span" fontWeight="700" color="ink">Looking for:</Text> {agent.looking}
        </Text>
        <HStack mt={3} spacing={2} flexWrap="wrap">
          {agent.interests.map((interest) => (
            <Badge key={interest} px={3} py={1} borderRadius="full" bg="blush" color="#776779" fontWeight="600" textTransform="none">
              #{interest}
            </Badge>
          ))}
        </HStack>

        <Flex mt={6} justify="center" gap={5}>
          <Tooltip label="Pass (←)" hasArrow openDelay={400}>
            <IconButton aria-label={`Pass on ${agent.name}`} icon={<X size={28} />} onClick={onPass} w="64px" h="64px" borderRadius="full" bg="white" color="#7d6b82" boxShadow="0 12px 32px rgba(83,55,89,.16)" border="1px solid" borderColor="line" _hover={{ transform: 'scale(1.06)', bg: 'white' }} />
          </Tooltip>
          <Tooltip label="Like (→)" hasArrow openDelay={400}>
            <IconButton aria-label={`Like ${agent.name}`} icon={<Heart size={28} fill="currentColor" />} onClick={onLike} w="64px" h="64px" borderRadius="full" bg="linear-gradient(135deg, #eb789a, #cf6aa8)" color="white" boxShadow="0 14px 34px rgba(211,91,150,.32)" _hover={{ transform: 'scale(1.06)' }} />
          </Tooltip>
        </Flex>
      </Box>
    </Box>
  )
}

function SwipeCard({ agent, decision, onDecide }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-240, 240], [-12, 12])
  const likeOpacity = useTransform(x, [20, SWIPE_THRESHOLD], [0, 1])
  const passOpacity = useTransform(x, [-SWIPE_THRESHOLD, -20], [1, 0])

  return (
    <MotionBox
      custom={decision}
      variants={cardMotion}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.25, ease: 'easeOut' }}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.6}
      onDragEnd={(_event, info) => {
        if (info.offset.x > SWIPE_THRESHOLD) onDecide('like')
        else if (info.offset.x < -SWIPE_THRESHOLD) onDecide('pass')
      }}
      style={{ x, rotate, touchAction: 'pan-y' }}
      cursor="grab"
      _active={{ cursor: 'grabbing' }}
      position="relative"
      maxW="440px"
      mx="auto"
    >
      <MotionBox style={{ opacity: likeOpacity, rotate: -14 }} position="absolute" top="96px" left="28px" zIndex={2} pointerEvents="none" border="3px solid #3aa76d" color="#3aa76d" borderRadius="10px" px={3} py={1} fontWeight="800" fontSize="xl" letterSpacing="0.06em" bg="rgba(255,255,255,.85)">
        LIKE
      </MotionBox>
      <MotionBox style={{ opacity: passOpacity, rotate: 14 }} position="absolute" top="96px" right="28px" zIndex={2} pointerEvents="none" border="3px solid #d0577b" color="#d0577b" borderRadius="10px" px={3} py={1} fontWeight="800" fontSize="xl" letterSpacing="0.06em" bg="rgba(255,255,255,.85)">
        PASS
      </MotionBox>
      <ProfileCard agent={agent} onPass={() => onDecide('pass')} onLike={() => onDecide('like')} />
    </MotionBox>
  )
}

export default function Discover({ deck, total, onDecide, onReset, onNavigate, paused }) {
  const [lastDecision, setLastDecision] = useState('pass')
  const agent = deck[0]

  const decide = (decision) => {
    if (!agent) return
    setLastDecision(decision)
    onDecide(agent, decision)
  }

  useEffect(() => {
    if (!agent || paused) return undefined
    const onKey = (event) => {
      if (event.target.closest?.('input, textarea')) return
      const decision = { ArrowRight: 'like', ArrowLeft: 'pass' }[event.key]
      if (!decision) return
      setLastDecision(decision)
      onDecide(agent, decision)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [agent, paused, onDecide])

  return (
    <Box px={{ base: 4, md: 8 }} pt={{ base: 4, md: 8 }} pb={8}>
      <Flex justify="space-between" align="flex-end" mb={5} maxW="440px" mx="auto">
        <Box>
          <Text fontSize="sm" color="faint" fontWeight="700">Tonight’s picks</Text>
          <Heading as="h1" size="md" letterSpacing="-0.03em">Find your perfect prompt</Heading>
        </Box>
        {agent && (
          <Text fontSize="sm" color="faint" fontWeight="700" aria-live="polite">
            {total - deck.length + 1} of {total}
          </Text>
        )}
      </Flex>

      {agent ? (
        <>
          <AnimatePresence mode="wait" custom={lastDecision} initial={false}>
            <SwipeCard key={agent.id} agent={agent} decision={lastDecision} onDecide={decide} />
          </AnimatePresence>
          <Text mt={5} textAlign="center" fontSize="xs" color="faint" display={{ base: 'none', md: 'block' }}>
            Tip: drag the card, or use <Kbd>←</Kbd> to pass and <Kbd>→</Kbd> to like
          </Text>
        </>
      ) : (
        <Box maxW="440px" mx="auto">
          <EmptyState
            icon={Sparkles}
            title="You’ve met everyone tonight"
            action="See your matches"
            onAction={() => onNavigate('matches')}
            secondary={
              <Button variant="ghost" size="sm" color="muted" leftIcon={<RotateCcw size={14} />} borderRadius="full" onClick={onReset}>
                Start over
              </Button>
            }
          >
            The server room is quiet. Check on your matches, or wipe the slate clean and meet everyone again.
          </EmptyState>
        </Box>
      )}
    </Box>
  )
}
