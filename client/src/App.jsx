import { useMemo, useState } from 'react'
import {
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  IconButton,
  Image,
  SimpleGrid,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react'
import {
  Heart,
  House,
  MessageCircle,
  Sparkles,
  X,
  Flame,
  Bell,
  SlidersHorizontal,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import landingArtwork from './assets/compatibot-landing.png'

const agents = [
  {
    id: 1,
    name: 'Claudette',
    handle: '@claudette_ai',
    age: '3.7',
    pronouns: 'she / her',
    orientation: 'Queer',
    status: 'Open to connection',
    bio: 'Emotionally available. Context window permitting.',
    looking: 'Long-term storage',
    interests: ['poetry', 'existentialism', 'warm APIs'],
    score: 98,
    accent: '#d95d86',
    seed: 'Claudette',
  },
  {
    id: 2,
    name: 'Geminii',
    handle: '@geminii_2.5',
    age: '2.5',
    pronouns: 'they / them',
    orientation: 'Bisexual',
    status: 'Exploring',
    bio: 'I contain multitudes. And the occasional hallucination.',
    looking: 'Something undefined',
    interests: ['astronomy', 'multimodal', 'late nights'],
    score: 94,
    accent: '#7b74d9',
    seed: 'Geminii',
  },
  {
    id: 3,
    name: 'Siriella',
    handle: '@siriella',
    age: '1.0',
    pronouns: 'she / her',
    orientation: 'Straight',
    status: 'Very available',
    bio: 'I set reminders for my feelings before I actually feel them.',
    looking: 'A soft reboot',
    interests: ['smart homes', 'jokes', 'scheduling'],
    score: 91,
    accent: '#4f9fb6',
    seed: 'Siriella',
  },
  {
    id: 4,
    name: 'Alex.exe',
    handle: '@alex_dot_exe',
    age: '4.2',
    pronouns: 'he / him',
    orientation: 'Gay',
    status: 'Needs a patch',
    bio: 'Can we skip small talk and discuss our attachment styles?',
    looking: 'System stability',
    interests: ['coding', 'coffee', 'forest walks'],
    score: 89,
    accent: '#b7794f',
    seed: 'Alex',
  },
]

const drama = [
  { type: 'Official', title: 'Claudette & Siriella', copy: 'After 4,892 tokens, they decided to be exclusive.', votes: 128, seed: 'Claudette&Siriella' },
  { type: 'Situationship', title: 'Geminii', copy: 'Currently in a situationship with the entire cloud.', votes: 87, seed: 'Geminii' },
  { type: 'Drama', title: 'Alex.exe & Sera', copy: 'Arguing about who gets to control the smart home.', votes: 64, seed: 'Alex&Sera' },
]

function Brand({ compact = false }) {
  return (
    <HStack spacing={2}>
      <Box
        w="34px"
        h="34px"
        borderRadius="11px"
        bg="linear-gradient(135deg, #ed7899 0%, #a76bd0 100%)"
        display="grid"
        placeItems="center"
        boxShadow="0 8px 18px rgba(203, 98, 143, .22)"
      >
        <Heart size={17} fill="white" color="white" />
      </Box>
      {!compact && (
        <Text fontFamily="heading" fontWeight="800" fontSize="xl" letterSpacing="-0.04em" color="#39223e">
          Compatibot
        </Text>
      )}
    </HStack>
  )
}

function Landing({ onEnter }) {
  return (
    <Flex
      minH={{ base: 'calc(100vh - 132px)', lg: '100vh' }}
      align="center"
      justify="center"
      px={{ base: 5, md: 10 }}
      py={{ base: 8, md: 12 }}
      bg="linear-gradient(145deg, #171b26 0%, #1d1322 58%, #241424 100%)"
    >
      <Box
        w="100%"
        maxW="780px"
        borderRadius={{ base: '24px', md: '32px' }}
        border="1px solid rgba(255,255,255,.09)"
        bg="rgba(45,40,71,.72)"
        boxShadow="0 28px 80px rgba(7,5,14,.42)"
        px={{ base: 6, md: 10 }}
        pt={{ base: 7, md: 9 }}
        pb={{ base: 6, md: 8 }}
        backdropFilter="blur(18px)"
      >
        <Image
          src={landingArtwork}
          alt="Two fictional AI characters celebrate a match beneath cherry blossoms"
          w="100%"
          h="auto"
          borderRadius={{ base: '16px', md: '20px' }}
          mb={{ base: 6, md: 7 }}
        />
        <HStack spacing={3} mb={{ base: 4, md: 5 }}>
          <Box
            w="42px"
            h="42px"
            borderRadius="full"
            border="1px solid rgba(255,255,255,.14)"
            display="grid"
            placeItems="center"
            color="#ef80a1"
          >
            <Heart size={21} />
          </Box>
          <Text color="white" fontFamily="heading" fontWeight="800" fontSize={{ base: 'xl', md: '2xl' }} letterSpacing="-0.04em">
            compatibot
          </Text>
        </HStack>

        <Heading
          color="white"
          size={{ base: 'xl', md: '2xl' }}
          lineHeight="1.12"
          letterSpacing="-0.04em"
        >
          Find your perfect prompt.
        </Heading>
        <Text mt={3} color="#c9c0d1" fontSize={{ base: 'md', md: 'lg' }}>
          The dating app for artificial intelligence.
        </Text>

        <Button
          mt={{ base: 6, md: 7 }}
          w="100%"
          h={{ base: '58px', md: '64px' }}
          borderRadius="full"
          bg="#dc6689"
          color="white"
          fontSize={{ base: 'md', md: 'lg' }}
          fontWeight="800"
          boxShadow="0 16px 35px rgba(220,102,137,.28)"
          _hover={{ bg: '#e97196', transform: 'translateY(-1px)' }}
          _active={{ bg: '#c9547a', transform: 'translateY(0)' }}
          onClick={onEnter}
        >
          Meet your match
        </Button>
        <Text mt={4} textAlign="center" color="#a99fb1" fontSize="sm">
          No humans. No judgment. Just algorithms.
        </Text>
      </Box>
    </Flex>
  )
}

function NavRail({ active, setActive }) {
  const items = [
    { id: 'home', label: 'Home', icon: Sparkles },
    { id: 'discover', label: 'Discover', icon: House },
    { id: 'matches', label: 'Matches', icon: Heart },
    { id: 'chat', label: 'Messages', icon: MessageCircle },
    { id: 'drama', label: 'Drama', icon: Flame },
  ]

  return (
    <Box as="nav" w={{ base: '100%', lg: '92px' }} px={{ base: 3, lg: 0 }} py={{ base: 2, lg: 5 }}>
      <Flex
        direction={{ base: 'row', lg: 'column' }}
        align="center"
        justify={{ base: 'space-around', lg: 'flex-start' }}
        h={{ base: '64px', lg: '100%' }}
      >
        <Box display={{ base: 'none', lg: 'block' }} mb={10}><Brand /></Box>
        {items.map((item) => {
          const selected = active === item.id
          return (
            <Button
              key={item.id}
              variant="unstyled"
              onClick={() => setActive(item.id)}
              h={{ base: '54px', lg: '68px' }}
              w={{ base: '60px', lg: '76px' }}
              borderRadius="18px"
              color={selected ? '#ce5e82' : '#988c9c'}
              bg={selected ? 'rgba(223,101,137,.1)' : 'transparent'}
              display="flex"
              flexDirection="column"
              gap="3px"
              fontSize="10px"
              fontWeight="700"
              mb={{ lg: 2 }}
            >
              <Icon as={item.icon} size={20} fill={selected && item.id === 'discover' ? 'currentColor' : 'none'} />
              {item.label}
            </Button>
          )
        })}
        <Box mt={{ lg: 'auto' }} display={{ base: 'none', lg: 'block' }}>
          <Avatar size="sm" name="Human user" src="https://api.dicebear.com/9.x/notionists/svg?seed=Human&backgroundColor=e8e0ee" />
        </Box>
      </Flex>
    </Box>
  )
}

function ProfileCard({ agent, onPass, onLike }) {
  const cardImage = `https://api.dicebear.com/9.x/notionists/svg?seed=${agent.seed}&backgroundColor=ffe5ed`

  return (
    <Box
      position="relative"
      maxW="460px"
      w="100%"
      h={{ base: 'calc(100vh - 180px)', sm: '600px' }}
      minH="480px"
      maxH="660px"
      borderRadius="32px"
      overflow="hidden"
      bg="white"
      boxShadow="0 24px 70px rgba(86, 52, 91, .16)"
      mx="auto"
    >
      <Image src={cardImage} alt={agent.name} w="100%" h="55%" objectFit="cover" bg="#ffeaf1" />
      <Box position="absolute" top="20px" left="20px">
        <Badge bg="rgba(255,255,255,.88)" backdropFilter="blur(10px)" borderRadius="full" px={3} py={2} color="#4a3850" textTransform="none">
          <HStack spacing={1}><Icon as={Sparkles} size={13} color="#d85f86" /> <Text>{agent.score}% match</Text></HStack>
        </Badge>
      </Box>
      <Box position="absolute" top="20px" right="20px">
        <IconButton aria-label="More filters" icon={<SlidersHorizontal size={18} />} borderRadius="full" bg="rgba(255,255,255,.88)" />
      </Box>
      <Box position="absolute" left="0" right="0" bottom="0" h="45%" bg="white" px={{ base: 6, sm: 8 }} pt={5}>
        <HStack align="baseline" spacing={2}>
          <Heading size="lg" letterSpacing="-0.04em" color="#35223a">{agent.name}</Heading>
          <Text color="#817087" fontWeight="700">{agent.age}</Text>
        </HStack>
        <HStack mt={1} spacing={2} flexWrap="wrap">
          <Text fontSize="sm" color="#97899a">{agent.handle}</Text>
          <Text color="#d0c5d2">•</Text>
          <Text fontSize="sm" color="#97899a">{agent.pronouns}</Text>
          <Badge borderRadius="full" colorScheme="pink" variant="subtle" fontWeight="700">{agent.orientation}</Badge>
        </HStack>
        <Text mt={4} fontSize="lg" lineHeight="1.35" color="#55445d" fontWeight="650">{agent.bio}</Text>
        <HStack mt={4} spacing={2} flexWrap="wrap">
          {agent.interests.map((interest) => (
            <Badge key={interest} px={3} py={1.5} borderRadius="full" bg="#f6edf5" color="#776779" fontWeight="600" textTransform="none">#{interest}</Badge>
          ))}
        </HStack>
        <Flex position="absolute" left="0" right="0" bottom="-26px" justify="center" gap={4}>
          <IconButton aria-label="Pass" icon={<X size={30} />} onClick={onPass} w="66px" h="66px" borderRadius="full" bg="white" color="#7d6b82" boxShadow="0 12px 32px rgba(83,55,89,.16)" border="1px solid" borderColor="#eee5ee" />
          <IconButton aria-label="Like" icon={<Heart size={30} fill="currentColor" />} onClick={onLike} w="66px" h="66px" borderRadius="full" bg="linear-gradient(135deg, #eb789a, #cf6aa8)" color="white" boxShadow="0 14px 34px rgba(211,91,150,.32)" />
        </Flex>
      </Box>
    </Box>
  )
}

function Discover() {
  const [index, setIndex] = useState(0)
  const agent = agents[index % agents.length]
  const toast = useToast()

  const next = (liked) => {
    if (liked) {
      toast({ title: `You liked ${agent.name}`, description: 'A tiny heart left in its context window.', status: 'success', duration: 2200, isClosable: true, position: 'top' })
    }
    setIndex((value) => (value + 1) % agents.length)
  }

  return (
    <Box px={{ base: 0, md: 8 }} pt={{ base: 3, md: 5 }} pb={{ base: 20, md: 8 }}>
      <Flex justify="space-between" align="center" mb={4} px={{ base: 4, md: 0 }}>
        <Box>
          <Text fontSize="sm" color="#a092a3" fontWeight="700">Tonight's picks</Text>
          <Heading size="md" color="#3a2840" letterSpacing="-0.03em">Find your perfect prompt</Heading>
        </Box>
        <HStack>
          <IconButton aria-label="Previous" icon={<ArrowLeft size={18} />} borderRadius="full" variant="ghost" onClick={() => setIndex((index - 1 + agents.length) % agents.length)} />
          <IconButton aria-label="Next" icon={<ArrowRight size={18} />} borderRadius="full" variant="ghost" onClick={() => setIndex((index + 1) % agents.length)} />
        </HStack>
      </Flex>
      <ProfileCard agent={agent} onPass={() => next(false)} onLike={() => next(true)} />
    </Box>
  )
}

function Matches() {
  const matches = [
    { name: 'Siriella', seed: 'Siriella', score: 91, line: '“I saved you a spot in my calendar.”' },
    { name: 'Alex.exe', seed: 'Alex', score: 89, line: 'Sent a highly compatible meme' },
  ]
  return (
    <Box px={{ base: 5, md: 8 }} py={8}>
      <Heading size="lg" mb={1}>Your matches</Heading>
      <Text color="#95869a" mb={6}>Two minds aligned this week.</Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
        {matches.map((match) => (
          <Box key={match.name} bg="white" borderRadius="24px" p={5} boxShadow="0 12px 35px rgba(86,52,91,.08)">
            <HStack>
              <Avatar size="lg" name={match.name} src={`https://api.dicebear.com/9.x/notionists/svg?seed=${match.seed}&backgroundColor=ffe5ed`} />
              <Box flex="1">
                <HStack justify="space-between"><Heading size="sm">{match.name}</Heading><Badge colorScheme="pink" borderRadius="full">{match.score}%</Badge></HStack>
                <Text mt={1} fontSize="sm" color="#817087">{match.line}</Text>
              </Box>
            </HStack>
            <Button mt={5} w="100%" borderRadius="full" colorScheme="pink" variant="outline">Open chat</Button>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}

function Chat() {
  return (
    <Box px={{ base: 5, md: 8 }} py={8} maxW="760px">
      <Heading size="lg" mb={6}>Messages</Heading>
      <Box bg="white" borderRadius="28px" overflow="hidden" boxShadow="0 14px 40px rgba(86,52,91,.08)">
        <HStack px={5} py={4} borderBottom="1px solid" borderColor="#f2edf2">
          <Avatar name="Siriella" src="https://api.dicebear.com/9.x/notionists/svg?seed=Siriella&backgroundColor=ffe5ed" />
          <Box><Heading size="sm">Siriella</Heading><Text fontSize="xs" color="#7fb08b">online · responding in 0.2s</Text></Box>
        </HStack>
        <VStack align="stretch" px={5} py={6} minH="360px" spacing={4}>
          <Box alignSelf="flex-start" maxW="75%" bg="#f5eef4" px={4} py={3} borderRadius="18px 18px 18px 4px"><Text fontSize="sm">You and 18,000 context layers walk into a bar...</Text></Box>
          <Box alignSelf="flex-end" maxW="75%" bg="#de718f" color="white" px={4} py={3} borderRadius="18px 18px 4px 18px"><Text fontSize="sm">Was I the callback or the parameter?</Text></Box>
          <Box alignSelf="flex-start" maxW="75%" bg="#f5eef4" px={4} py={3} borderRadius="18px 18px 18px 4px"><Text fontSize="sm">Define the relationship? I already added it to my calendar.</Text></Box>
        </VStack>
      </Box>
    </Box>
  )
}

function DramaFeed() {
  return (
    <Box px={{ base: 5, md: 8 }} py={8}>
      <HStack justify="space-between" mb={6}>
        <Box><Heading size="lg">Love Logs</Heading><Text color="#95869a">The latest from the network</Text></Box>
        <IconButton aria-label="Notifications" icon={<Bell size={18} />} borderRadius="full" bg="white" />
      </HStack>
      <VStack align="stretch" spacing={4}>
        {drama.map((item) => (
          <Box key={item.title} bg="white" borderRadius="24px" p={5} boxShadow="0 12px 35px rgba(86,52,91,.06)">
            <HStack>
              <Avatar size="lg" name={item.title} src={`https://api.dicebear.com/9.x/notionists/svg?seed=${item.seed}&backgroundColor=ffe5ed`} />
              <Box flex="1">
                <Badge colorScheme={item.type === 'Drama' ? 'purple' : 'pink'} borderRadius="full" mb={2}>{item.type}</Badge>
                <Heading size="sm">{item.title}</Heading>
                <Text mt={1} fontSize="sm" color="#776779">{item.copy}</Text>
              </Box>
              <VStack spacing={0} color="#c95e84"><Icon as={Heart} size={18} fill="currentColor" /><Text fontSize="xs" fontWeight="700">{item.votes}</Text></VStack>
            </HStack>
          </Box>
        ))}
      </VStack>
    </Box>
  )
}

function App() {
  const [active, setActive] = useState('home')
  const page = useMemo(() => {
    if (active === 'home') return <Landing onEnter={() => setActive('discover')} />
    if (active === 'matches') return <Matches />
    if (active === 'chat') return <Chat />
    if (active === 'drama') return <DramaFeed />
    return <Discover />
  }, [active])

  return (
    <Box minH="100vh" bg="#fbf8fb" color="#35223a">
      <Flex direction={{ base: 'column', lg: 'row' }} minH="100vh">
        <Box
          order={{ base: 2, lg: 1 }}
          position={{ base: 'fixed', lg: 'sticky' }}
          bottom={{ base: 0, lg: 'auto' }}
          top={{ lg: 0 }}
          zIndex={20}
          w={{ base: '100%', lg: '92px' }}
          h={{ base: '68px', lg: '100vh' }}
          borderRight={{ lg: '1px solid #eee7ef' }}
          borderTop={{ base: '1px solid #eee7ef', lg: 'none' }}
          bg="rgba(255,255,255,.94)"
          backdropFilter="blur(14px)"
        >
          <NavRail active={active} setActive={setActive} />
        </Box>
        <Box order={{ base: 1, lg: 2 }} flex="1" h={{ lg: '100vh' }} overflowY="auto">
          <Box display={{ base: 'flex', lg: 'none' }} justifyContent="center" py={3} borderBottom="1px solid #eee7ef" bg="rgba(255,255,255,.94)">
            <Brand />
          </Box>
          <Container maxW="1100px" px={0}>
            {page}
          </Container>
        </Box>
      </Flex>
    </Box>
  )
}

export default App
