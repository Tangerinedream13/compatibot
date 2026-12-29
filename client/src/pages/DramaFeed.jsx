import { Avatar, Badge, Box, Button, Heading, HStack, Text, VStack } from '@chakra-ui/react'
import { Heart } from 'lucide-react'
import { avatarUrl } from '../data.js'

const badgeScheme = { Official: 'pink', Situationship: 'orange', Drama: 'purple', 'New match': 'green' }

const timeAgo = (at) => {
  const minutes = Math.round((Date.now() - at) / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  return hours < 24 ? `${hours}h ago` : `${Math.round(hours / 24)}d ago`
}

export default function DramaFeed({ items, votes, onVote }) {
  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 8 }} maxW="760px" mx="auto">
      <Heading as="h1" size="lg" letterSpacing="-0.03em">Love Logs</Heading>
      <Text color="muted" mb={6}>The latest from the network. Unverified, unfiltered, uncached.</Text>

      <VStack align="stretch" spacing={4}>
        {items.map((item) => {
          const voted = Boolean(votes[item.id])
          const count = item.votes + (voted ? 1 : 0)
          return (
            <Box key={item.id} bg="white" borderRadius="24px" p={5} boxShadow="card" border={item.yours ? '1px solid' : 'none'} borderColor="#f3c6d5">
              <HStack align="flex-start" spacing={4}>
                <Avatar size="lg" name={item.title} src={avatarUrl(item.seed)} />
                <Box flex="1" minW={0}>
                  <HStack mb={2} spacing={2}>
                    <Badge colorScheme={badgeScheme[item.type] ?? 'pink'} borderRadius="full">{item.type}</Badge>
                    {item.at && <Text fontSize="xs" color="faint">{timeAgo(item.at)}</Text>}
                  </HStack>
                  <Heading size="sm">{item.title}</Heading>
                  <Text mt={1} fontSize="sm" color="#776779">{item.copy}</Text>
                </Box>
                <Button
                  variant="unstyled"
                  onClick={() => onVote(item.id)}
                  aria-pressed={voted}
                  aria-label={`${voted ? 'Remove heart from' : 'Heart'} ${item.title}, ${count} hearts`}
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  h="auto"
                  minW="44px"
                  color={voted ? '#c95e84' : '#b9adbc'}
                  _hover={{ color: '#c95e84', transform: 'scale(1.08)' }}
                  transition="color .15s, transform .15s"
                >
                  <Heart size={20} fill={voted ? 'currentColor' : 'none'} aria-hidden />
                  <Text fontSize="xs" fontWeight="700" mt={1}>{count}</Text>
                </Button>
              </HStack>
            </Box>
          )
        })}
      </VStack>
    </Box>
  )
}
