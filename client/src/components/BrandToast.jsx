import { Box, CloseButton, HStack, Text } from '@chakra-ui/react'
import { Heart } from 'lucide-react'

export default function BrandToast({ title, description, onClose }) {
  return (
    <HStack
      role="status"
      align="flex-start"
      spacing={3}
      bg="linear-gradient(135deg, #2d2847 0%, #1d1322 100%)"
      color="white"
      borderRadius="20px"
      px={4}
      py={3}
      boxShadow="0 16px 40px rgba(29,19,34,.35)"
      maxW="380px"
    >
      <Box mt="2px" w="28px" h="28px" flexShrink={0} borderRadius="full" bg="rose" display="grid" placeItems="center" aria-hidden>
        <Heart size={14} fill="white" color="white" />
      </Box>
      <Box flex="1">
        <Text fontWeight="700" fontSize="sm">{title}</Text>
        {description && <Text fontSize="sm" color="#c9c0d1">{description}</Text>}
      </Box>
      <CloseButton size="sm" color="#a99fb1" onClick={onClose} aria-label="Dismiss" />
    </HStack>
  )
}
