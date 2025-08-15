import { ChatMessage } from './types'

export async function saveChatToFile(chatId: string, messages: ChatMessage[]): Promise<boolean> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ chatId, messages }),
    })
    
    if (!response.ok) {
      throw new Error('Failed to save chat')
    }
    
    return true
  } catch (error) {
    console.error('Failed to save chat:', error)
    return false
  }
}

export async function loadChatFromFile(chatId: string): Promise<ChatMessage[]> {
  try {
    const response = await fetch(`/api/chat?chatId=${chatId}`)
    
    if (!response.ok) {
      throw new Error('Failed to load chat')
    }
    
    const data = await response.json()
    
    return data.messages.map((line: string, index: number) => {
      const [timestampPart, ...rest] = line.split('] ')
      const senderContent = rest.join('] ')
      const [sender, ...contentParts] = senderContent.split(': ')
      const content = contentParts.join(': ').replace(' (read)', '')
      
      return {
        id: index.toString(),
        content,
        isMe: sender === 'You',
        sender,
        timestamp: timestampPart.slice(1),
        read: line.includes('(read)')
      }
    })
  } catch (error) {
    console.error('Failed to load chat:', error)
    return []
  }
}