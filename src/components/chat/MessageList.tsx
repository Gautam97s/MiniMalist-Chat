'use client'
import { Box, Flex, Avatar, Text, IconButton } from '@chakra-ui/react'
import { CloseIcon } from '@chakra-ui/icons'
import { useChatStore } from '@/lib/chatStore'

export default function MessageList() {
  const { selectedChat, chats, selectChat } = useChatStore()
  const chat = chats.find(c => c.id === selectedChat)

  // Improved timestamp formatting with better error handling
  const formatTimestamp = (timestamp: string) => {
    // If timestamp is already in HH:MM format, return it directly
    if (/^\d{1,2}:\d{2}( [AP]M)?$/i.test(timestamp)) {
      return timestamp
    }
    
    try {
      // Try parsing as ISO string or milliseconds
      const date = new Date(timestamp)
      if (isNaN(date.getTime())) {
        // If still invalid, return original timestamp
        return timestamp
      }
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } catch {
      return timestamp // fallback to original if all parsing fails
    }
  }

  if (!chat) {
    return (
      <Flex flex={1} align="center" justify="center" color="gray.400">
        Select a chat to start messaging
      </Flex>
    )
  }

  return (
    <Flex direction="column" flex={1} overflow="hidden">
      {/* Chat Header (unchanged) */}
      <Flex 
        align="center" 
        justify="space-between" 
        px={4} 
        py={3} 
        borderBottom="1px solid" 
        borderColor="gray.200"
        bg="white"
        boxShadow="sm"
        zIndex={1}
      >
        <Flex align="center" gap={3}>
          <Avatar name={chat.name} size="sm" />
          <Text fontWeight="bold" fontSize="md">{chat.name}</Text>
        </Flex>
        <IconButton
          icon={<CloseIcon boxSize={3} />}
          aria-label="Close chat"
          variant="ghost"
          size="sm"
          onClick={() => selectChat(null)}
          _hover={{ bg: 'gray.100' }}
        />
      </Flex>

      {/* Messages Area */}
      <Box flex={1} overflowY="auto" p={4} bg="gray.50">
        {chat.messages.length === 0 ? (
          <Text color="gray.500">No messages yet</Text>
        ) : (
          chat.messages.map((msg, index) => (
            <Flex 
              key={index} 
              justify={msg.isMe ? 'flex-end' : 'flex-start'} 
              mb={4}
              direction="column"
              align={msg.isMe ? 'flex-end' : 'flex-start'}
            >
              <Box
                bg={msg.isMe ? 'blue.500' : 'gray.200'}
                color={msg.isMe ? 'white' : 'black'}
                px={4}
                py={2}
                borderRadius="xl"
                maxW="75%"
              >
                {msg.content}
                <Text
                  fontSize="xs"
                  color={msg.isMe ? 'whiteAlpha.700' : 'gray.500'}
                  mt={1}
                  textAlign={msg.isMe ? 'right' : 'left'}
                >
                  {formatTimestamp(msg.timestamp)}
                </Text>
              </Box>
            </Flex>
          ))
        )}
      </Box>
    </Flex>
  )
}