import { create } from 'zustand'
import { saveChatToFile } from '../app/api/chat/fileUtils'

interface Message {
  id: string
  content: string
  isMe: boolean
  sender: string
  timestamp: string
  read: boolean
}

interface MessageStore {
  messages: Message[]
  currentChatId: string | null
  setCurrentChat: (chatId: string) => void
  addMessage: (message: Omit<Message, 'id' | 'timestamp' | 'read'>) => void
  markAsRead: (messageId: string) => void
}

export const useMessageStore = create<MessageStore>((set, get) => ({
  messages: [],
  currentChatId: null,

  setCurrentChat: (chatId) => {
    set({ currentChatId: chatId })
    // Mark all messages as read when chat is opened
    set(state => ({
      messages: state.messages.map(msg => ({
        ...msg,
        read: true
      }))
    }))
    
    // Persist changes
    const { messages } = get()
    if (chatId) {
      saveChatToFile(chatId, messages.filter(msg => msg.isMe === false))
    }
  },

  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    }

    set(state => {
      const updatedMessages = [...state.messages, newMessage]
      
      // Persist to file if chat is selected
      if (state.currentChatId) {
        saveChatToFile(state.currentChatId, updatedMessages.filter(msg => msg.isMe === false))
      }
      
      return { messages: updatedMessages }
    })
  },

  markAsRead: (messageId) => {
    set(state => ({
      messages: state.messages.map(msg => 
        msg.id === messageId ? { ...msg, read: true } : msg
      )
    }))
  }
}))