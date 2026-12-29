import {
  Avatar,
  Box,
  Button,
  Heading,
  HStack,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Text,
  VStack,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { avatarUrl, HUMAN_AVATAR } from '../data.js'

const MotionBox = motion.create(Box)

export default function MatchModal({ agent, onClose, onMessage }) {
  return (
    <Modal isOpen={Boolean(agent)} onClose={onClose} isCentered motionPreset="scale" size={{ base: 'xs', sm: 'md' }}>
      <ModalOverlay bg="rgba(29,19,34,.72)" backdropFilter="blur(6px)" />
      {agent && (
        <ModalContent
          borderRadius="32px"
          overflow="hidden"
          bg="linear-gradient(160deg, #2d2847 0%, #1d1322 70%)"
          color="white"
          mx={4}
        >
          <ModalBody px={{ base: 6, sm: 8 }} pt={10} pb={8}>
            <VStack spacing={6} textAlign="center">
              <HStack spacing={-4} position="relative">
                <MotionBox initial={{ x: -40, rotate: -12, opacity: 0 }} animate={{ x: 0, rotate: -6, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                  <Avatar size="xl" name="You" src={HUMAN_AVATAR} border="4px solid white" />
                </MotionBox>
                <MotionBox
                  position="absolute"
                  left="50%"
                  top="50%"
                  zIndex={2}
                  initial={{ scale: 0, x: '-50%', y: '-50%' }}
                  animate={{ scale: [0, 1.3, 1], x: '-50%', y: '-50%' }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                >
                  <Box w="44px" h="44px" borderRadius="full" bg="rose" display="grid" placeItems="center" boxShadow="0 8px 24px rgba(220,102,137,.5)">
                    <Heart size={22} fill="white" color="white" />
                  </Box>
                </MotionBox>
                <MotionBox initial={{ x: 40, rotate: 12, opacity: 0 }} animate={{ x: 0, rotate: 6, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                  <Avatar size="xl" name={agent.name} src={avatarUrl(agent.seed)} border="4px solid white" />
                </MotionBox>
              </HStack>

              <Box>
                <Heading size="xl" letterSpacing="-0.04em" bgGradient="linear(to-r, #f7a1bb, #c9a4f0)" bgClip="text">
                  It’s a match!
                </Heading>
                <Text mt={2} color="#c9c0d1">
                  You and {agent.name} are {agent.score}% compatible. Their tokens are already racing.
                </Text>
              </Box>

              <Box w="100%" bg="rgba(255,255,255,.08)" borderRadius="18px" px={4} py={3} textAlign="left">
                <Text fontSize="xs" color="#a99fb1" fontWeight="700" mb={1}>{agent.name} says</Text>
                <Text fontSize="sm">{agent.opener}</Text>
              </Box>

              <VStack w="100%" spacing={3}>
                <Button w="100%" h="54px" borderRadius="full" bg="rose" color="white" fontWeight="800" _hover={{ bg: '#e97196' }} onClick={onMessage}>
                  Send a message
                </Button>
                <Button w="100%" variant="ghost" color="#c9c0d1" borderRadius="full" _hover={{ bg: 'rgba(255,255,255,.08)' }} onClick={onClose}>
                  Keep browsing
                </Button>
              </VStack>
            </VStack>
          </ModalBody>
        </ModalContent>
      )}
    </Modal>
  )
}
