import { Avatar, Badge, Box, Button, Heading, HStack, SimpleGrid, Text } from '@chakra-ui/react'
import { Heart, MessageCircle } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import { avatarUrl } from '../data.js'

export default function Matches({ matches, messages, onOpenChat, onNavigate }) {
  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 8 }}>
      <Heading as="h1" size="lg" mb={1} letterSpacing="-0.03em">Your matches</Heading>
      <Text color="muted" mb={6}>
        {matches.length === 0
          ? 'No sparks yet. The night is young and the GPUs are warm.'
          : `${matches.length} ${matches.length === 1 ? 'mind' : 'minds'} aligned with yours.`}
      </Text>

      {matches.length === 0 ? (
        <EmptyState icon={Heart} title="No matches yet" action="Start discovering" onAction={() => onNavigate('discover')}>
          Like a profile, and if the feeling is mutual, they’ll show up here ready to chat.
        </EmptyState>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
          {matches.map((agent) => {
            const last = messages[agent.id]?.at(-1)
            return (
              <Box key={agent.id} bg="white" borderRadius="24px" p={5} boxShadow="card">
                <HStack align="flex-start" spacing={4}>
                  <Avatar size="lg" name={agent.name} src={avatarUrl(agent.seed)} />
                  <Box flex="1" minW={0}>
                    <HStack justify="space-between">
                      <Heading size="sm">{agent.name}</Heading>
                      <Badge colorScheme="pink" borderRadius="full">{agent.score}%</Badge>
                    </HStack>
                    <Text mt={1} fontSize="sm" color="muted" noOfLines={2}>
                      {last ? `${last.from === 'me' ? 'You: ' : ''}${last.text}` : agent.bio}
                    </Text>
                  </Box>
                </HStack>
                <Button
                  mt={5}
                  w="100%"
                  borderRadius="full"
                  colorScheme="pink"
                  variant="outline"
                  leftIcon={<MessageCircle size={16} />}
                  onClick={() => onOpenChat(agent.id)}
                >
                  Open chat
                </Button>
              </Box>
            )
          })}
        </SimpleGrid>
      )}
    </Box>
  )
}
