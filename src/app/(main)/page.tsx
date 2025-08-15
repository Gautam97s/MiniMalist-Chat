'use client'
import { Flex } from '@chakra-ui/react'
import Sidebar from '@/components/sidebar/Sidebar'
import MessageList from '@/components/chat/MessageList'
import MessageInput from '@/components/chat/MessageInput'

export default function Home() {
  return (
    <Flex h="100vh" maxH="100vh">
      <Sidebar />
      <Flex direction="column" flex={1}>
        <MessageList />
        <MessageInput />
      </Flex>
    </Flex>
  )
}