interface Chat {
    id: string
    name: string
    lastMessage: string
    unread?: number
  }
  
  export const mockChats: Chat[] = [
    {
      id: '1',
      name: 'John Doe',
      lastMessage: 'Hey, how are you?',
      unread: 2
    },
    {
      id: '2',
      name: 'Team Chat',
      lastMessage: 'Meeting at 3pm'
    }
  ]