'use client'
import { Flex, Box, Text, Avatar } from '@chakra-ui/react'
import { mockChats } from '@/lib/constants'

export default function ChatList() {
  return (
    <Box overflowY="auto">
      {mockChats.map(chat => (
        <Flex key={chat.id} p={3} _hover={{ bg: 'gray.100' }} align="center" cursor="pointer">
          <Avatar name={chat.name} size="sm" mr={3} />
          <Box>
            <Text fontWeight="bold">{chat.name}</Text>
            <Text fontSize="sm" color="gray.500">{chat.lastMessage}</Text>
          </Box>
        </Flex>
      ))}
    </Box>
  )
}