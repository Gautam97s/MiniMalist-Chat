'use client'
import { useState } from 'react'
import { 
  Flex, Input, IconButton, InputRightElement, 
  InputGroup, useToast 
} from '@chakra-ui/react'
import { ArrowForwardIcon } from '@chakra-ui/icons'
import { useChatStore } from '@/lib/chatStore'

export default function MessageInput() {
  const [message, setMessage] = useState('')
  const toast = useToast()
  const { selectedChat, addMessage } = useChatStore()

  const handleSend = () => {
    if (!selectedChat) {
      toast({
        title: 'No chat selected',
        status: 'error',
        duration: 2000,
        isClosable: true,
      })
      return
    }

    if (message.trim() === '') {
      toast({
        title: 'Message is empty',
        status: 'warning',
        duration: 2000,
        isClosable: true,
      })
      return
    }

    addMessage(selectedChat, {
      content: message,
      isMe: true,
      sender: 'You'
    })

    setMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!selectedChat) return null

  return (
    <Flex p={4} bg="white" borderTopWidth="1px" borderColor="gray.200">
      <InputGroup>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type a message..."
          borderRadius="full"
          bg="gray.100"
          _focus={{ bg: 'white', boxShadow: 'outline' }}
          pr="4.5rem"
        />
        <InputRightElement width="4.5rem">
          <IconButton
            aria-label="Send message"
            icon={<ArrowForwardIcon />}
            colorScheme="blue"
            size="sm"
            borderRadius="full"
            onClick={handleSend}
            isDisabled={!message.trim()}
          />
        </InputRightElement>
      </InputGroup>
    </Flex>
  )
}