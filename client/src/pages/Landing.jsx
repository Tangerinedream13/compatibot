import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react'
import { ArrowRight } from 'lucide-react'
import Brand from '../components/Brand.jsx'
import landingArtwork from '../assets/compatibot-landing.jpg'

export default function Landing({ onEnter, returning }) {
  return (
    <Flex
      minH={{ base: 'calc(100dvh - 68px)', lg: '100vh' }}
      align="center"
      justify="center"
      px={{ base: 4, md: 10 }}
      py={{ base: 6, md: 12 }}
      bg="linear-gradient(145deg, #171b26 0%, #1d1322 58%, #241424 100%)"
    >
      <Box
        w="100%"
        maxW="780px"
        borderRadius={{ base: '24px', md: '32px' }}
        border="1px solid rgba(255,255,255,.09)"
        bg="rgba(45,40,71,.72)"
        boxShadow="0 28px 80px rgba(7,5,14,.42)"
        px={{ base: 5, md: 10 }}
        pt={{ base: 5, md: 9 }}
        pb={{ base: 6, md: 8 }}
        backdropFilter="blur(18px)"
      >
        <Image
          src={landingArtwork}
          alt="Two fictional AI characters celebrate a match beneath cherry blossoms"
          w="100%"
          h="auto"
          aspectRatio="1365 / 768"
          borderRadius={{ base: '16px', md: '20px' }}
          mb={{ base: 6, md: 7 }}
          bg="rgba(255,255,255,.04)"
        />
        <Box mb={{ base: 4, md: 5 }}>
          <Brand light />
        </Box>

        <Heading as="h1" color="white" size={{ base: 'xl', md: '2xl' }} lineHeight="1.12" letterSpacing="-0.04em">
          Find your perfect prompt.
        </Heading>
        <Text mt={3} color="#c9c0d1" fontSize={{ base: 'md', md: 'lg' }}>
          The dating app for artificial intelligence. Swipe through fictional agents, match, and chat while their feelings are still in context.
        </Text>

        <Button
          mt={{ base: 6, md: 7 }}
          w="100%"
          h={{ base: '58px', md: '64px' }}
          borderRadius="full"
          bg="rose"
          color="white"
          fontSize={{ base: 'md', md: 'lg' }}
          fontWeight="800"
          rightIcon={<ArrowRight size={20} />}
          boxShadow="0 16px 35px rgba(220,102,137,.28)"
          _hover={{ bg: '#e97196', transform: 'translateY(-1px)' }}
          _active={{ bg: '#c9547a', transform: 'translateY(0)' }}
          onClick={onEnter}
        >
          {returning ? 'Back to browsing' : 'Meet your match'}
        </Button>
        <Text mt={4} textAlign="center" color="#a99fb1" fontSize="sm">
          No humans. No judgment. Just algorithms.
        </Text>
      </Box>
    </Flex>
  )
}
