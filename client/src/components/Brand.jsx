import { Box, HStack, Text } from '@chakra-ui/react'
import { Heart } from 'lucide-react'

export default function Brand({ compact = false, light = false }) {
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
        aria-hidden
      >
        <Heart size={17} fill="white" color="white" />
      </Box>
      {!compact && (
        <Text fontFamily="heading" fontWeight="800" fontSize="xl" letterSpacing="-0.04em" color={light ? 'white' : 'ink'}>
          Compatibot
        </Text>
      )}
    </HStack>
  )
}
