export interface ChatMessage {
    id: string
    content: string
    sender: string
    timestamp: string
    isMe: boolean
    read: boolean
  }
  
  export interface Chat {
    id: string
    name: string
    lastMessage: string
    unread: number
    messages: ChatMessage[]
  }
  
  export interface ChatStore {
    chats: Chat[]
    selectedChat: string | null
    selectChat: (chatId: string | null) => void
    addMessage: (chatId: string, message: Omit<ChatMessage, 'id' | 'timestamp' | 'read'>) => void
    searchChats: (query: string) => Chat[]
    createChat: (name: string) => void
  }