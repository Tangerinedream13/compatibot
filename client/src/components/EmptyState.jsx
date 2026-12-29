import { Box, Button, Heading, Text, VStack } from '@chakra-ui/react'

export default function EmptyState({ icon: IconComponent, title, children, action, onAction, secondary }) {
  return (
    <VStack bg="white" borderRadius="28px" boxShadow="card" px={{ base: 6, md: 10 }} py={{ base: 10, md: 14 }} spacing={4} textAlign="center">
      <Box w="64px" h="64px" borderRadius="full" bg="blush" color="rose" display="grid" placeItems="center" aria-hidden>
        <IconComponent size={28} />
      </Box>
      <Heading size="md" letterSpacing="-0.03em">{title}</Heading>
      <Text color="muted" maxW="360px">{children}</Text>
      {action && (
        <Button mt={2} borderRadius="full" bg="rose" color="white" px={7} _hover={{ bg: '#e97196' }} onClick={onAction}>
          {action}
        </Button>
      )}
      {secondary}
    </VStack>
  )
}
