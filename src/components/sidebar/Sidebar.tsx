'use client'
import { useState } from 'react'
import { 
  Box, Flex, Text, Avatar, Input, InputGroup, InputLeftElement, 
  IconButton, Button, useDisclosure, Modal, ModalOverlay, 
  ModalContent, ModalHeader, ModalCloseButton, ModalBody, 
  ModalFooter, FormControl, FormLabel, useColorModeValue 
} from '@chakra-ui/react'
import { SearchIcon, AddIcon } from '@chakra-ui/icons'
import { useChatStore } from '@/lib/chatStore'

export default function Sidebar() {
  const [searchQuery, setSearchQuery] = useState('')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [newChatName, setNewChatName] = useState('')
  const { chats, selectedChat, selectChat, searchChats, createChat } = useChatStore()

  const filteredChats = searchQuery ? searchChats(searchQuery) : chats

  // Dark theme colors
  const bgColor = useColorModeValue('gray.50', 'gray.800')
  const borderColor = useColorModeValue('gray.200', 'gray.700')
  const hoverBg = useColorModeValue('gray.100', 'gray.700')
  const selectedBg = useColorModeValue('gray.200', 'gray.600')
  const inputBg = useColorModeValue('white', 'gray.700')
  const textColor = useColorModeValue('gray.800', 'white')
  const mutedTextColor = useColorModeValue('gray.500', 'gray.400')

  const handleCreateChat = () => {
    if (newChatName.trim()) {
      createChat(newChatName)
      setNewChatName('')
      onClose()
    }
  }

  return (
    <Box 
      w="300px" 
      borderRight="1px solid" 
      borderColor={borderColor} 
      p={4}
      bg={bgColor}
      color={textColor}
    >
      <Flex mb={4} gap={2}>
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <SearchIcon color={mutedTextColor} />
          </InputLeftElement>
          <Input 
            placeholder="Search conversations" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            borderRadius="full"
            bg={inputBg}
            _focus={{ bg: inputBg, boxShadow: 'outline' }}
            color={textColor}
          />
        </InputGroup>
        <IconButton
          aria-label="Create new chat"
          icon={<AddIcon />}
          borderRadius="full"
          onClick={onOpen}
          bg={inputBg}
          _hover={{ bg: hoverBg }}
        />
      </Flex>

      <Box overflowY="auto" h="calc(100vh - 120px)">
        {filteredChats.map(chat => (
          <Flex 
            key={chat.id} 
            p={3} 
            bg={selectedChat === chat.id ? selectedBg : 'transparent'}
            _hover={{ bg: hoverBg }}
            align="center" 
            cursor="pointer"
            borderRadius="md"
            onClick={() => selectChat(chat.id)}
          >
            <Avatar name={chat.name} size="sm" mr={3} />
            <Box flex={1}>
              <Text fontWeight="bold">{chat.name}</Text>
              <Text fontSize="sm" color={mutedTextColor} noOfLines={1}>
                {chat.lastMessage || 'No messages yet'}
              </Text>
            </Box>
            {chat.unread > 0 && (
              <Box 
                bg="blue.500" 
                color="white" 
                borderRadius="full" 
                w={5} 
                h={5} 
                display="flex" 
                alignItems="center" 
                justifyContent="center"
              >
                <Text fontSize="xs">{chat.unread}</Text>
              </Box>
            )}
          </Flex>
        ))}
      </Box>

      {/* New Chat Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent bg={bgColor} color={textColor}>
          <ModalHeader>Create New Chat</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormControl>
              <FormLabel>Chat Name</FormLabel>
              <Input 
                placeholder="Enter chat name"
                value={newChatName}
                onChange={(e) => setNewChatName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateChat()}
                autoFocus
                bg={inputBg}
                borderColor={borderColor}
              />
            </FormControl>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={handleCreateChat}>
              Create
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}