import { Avatar, Box, Button, Flex, Text } from '@chakra-ui/react'
import { Compass, Flame, Heart, House, MessageCircle } from 'lucide-react'
import Brand from './Brand.jsx'
import { HUMAN_AVATAR } from '../data.js'

const items = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'matches', label: 'Matches', icon: Heart },
  { id: 'chat', label: 'Messages', icon: MessageCircle },
  { id: 'drama', label: 'Drama', icon: Flame },
]

export default function NavRail({ active, onNavigate, badges = {} }) {
  return (
    <Box as="nav" aria-label="Main" w="100%" h="100%" px={{ base: 2, lg: 0 }} py={{ base: 1, lg: 5 }}>
      <Flex
        direction={{ base: 'row', lg: 'column' }}
        align="center"
        justify={{ base: 'space-around', lg: 'flex-start' }}
        h="100%"
      >
        <Box display={{ base: 'none', lg: 'block' }} mb={10}>
          <Brand compact />
        </Box>
        {items.map(({ id, label, icon: ItemIcon }) => {
          const selected = active === id
          return (
            <Button
              key={id}
              variant="unstyled"
              onClick={() => onNavigate(id)}
              aria-current={selected ? 'page' : undefined}
              position="relative"
              h={{ base: '56px', lg: '68px' }}
              w={{ base: '64px', lg: '76px' }}
              borderRadius="18px"
              color={selected ? '#ce5e82' : '#988c9c'}
              bg={selected ? 'rgba(223,101,137,.1)' : 'transparent'}
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              gap="4px"
              fontSize="10px"
              fontWeight="700"
              mb={{ lg: 2 }}
              transition="background .15s, color .15s"
              _hover={{ color: '#ce5e82' }}
            >
              <ItemIcon size={20} fill={selected && id === 'matches' ? 'currentColor' : 'none'} aria-hidden />
              {label}
              {badges[id] > 0 && (
                <Text
                  as="span"
                  position="absolute"
                  top={{ base: '6px', lg: '8px' }}
                  right={{ base: '12px', lg: '16px' }}
                  minW="18px"
                  h="18px"
                  px="5px"
                  borderRadius="full"
                  bg="rose"
                  color="white"
                  fontSize="10px"
                  lineHeight="18px"
                  aria-label={`${badges[id]} new`}
                >
                  {badges[id]}
                </Text>
              )}
            </Button>
          )
        })}
        <Box mt={{ lg: 'auto' }} display={{ base: 'none', lg: 'block' }}>
          <Avatar size="sm" name="You" src={HUMAN_AVATAR} />
        </Box>
      </Flex>
    </Box>
  )
}
