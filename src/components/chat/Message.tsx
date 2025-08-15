'use client'
import { Flex, Box, Text, Avatar, Tooltip } from '@chakra-ui/react'

interface MessageProps {
  id: string
  content: string
  isMe: boolean
  sender: string
  timestamp: string
  read: boolean
}

export default function Message({ content, isMe, sender, timestamp, read }: MessageProps) {
  return (
    <Flex justify={isMe ? "flex-end" : "flex-start"} mb={4} px={2}>
      {!isMe && <Avatar name={sender} size="sm" mr={2} />}
      <Box
        bg={isMe ? "blue.500" : "gray.100"}
        color={isMe ? "white" : "black"}
        px={4}
        py={2}
        borderRadius="xl"
        maxW="80%"
        boxShadow="sm"
      >
        {!isMe && (
          <Text fontWeight="bold" fontSize="sm" mb={1}>
            {sender}
          </Text>
        )}
        <Text>{content}</Text>
        <Flex justify="flex-end" align="center" mt={1} gap={1}>
          <Text fontSize="xs" color={isMe ? "whiteAlpha.700" : "gray.500"}>
            {timestamp}
          </Text>
          {isMe && (
            <Tooltip label={read ? "Read" : "Sent"}>
              <Box 
                w={2} 
                h={2} 
                borderRadius="full" 
                bg={read ? "blue.300" : "gray.400"} 
              />
            </Tooltip>
          )}
        </Flex>
      </Box>
    </Flex>
  )
}