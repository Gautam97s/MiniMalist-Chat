import fs from 'fs'
import path from 'path'
import { ChatMessage } from '../../../lib/types'

const OUTPUT_DIR = path.join(process.cwd(), 'output')

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR)
}

export function saveChatToFile(chatId: string, messages: ChatMessage[]) {
  const filePath = path.join(OUTPUT_DIR, `${chatId}.txt`)
  const content = messages.map(msg => 
    `[${msg.timestamp}] ${msg.sender}: ${msg.content}${msg.read ? ' (read)' : ''}`
  ).join('\n')
  
  fs.writeFileSync(filePath, content)
}

export function loadChatFromFile(chatId: string): ChatMessage[] {
  const filePath = path.join(OUTPUT_DIR, `${chatId}.txt`)
  if (!fs.existsSync(filePath)) return []
  
  const content = fs.readFileSync(filePath, 'utf-8')
  return content.split('\n')
    .filter(line => line.trim())
    .map((line, index) => {
      const [timestamp, senderContent] = line.split('] ')
      const [sender, content] = senderContent.split(': ')
      const cleanContent = content.replace(' (read)', '')
      
      return {
        id: index.toString(),
        content: cleanContent,
        isMe: sender === 'You',
        sender,
        timestamp: timestamp.slice(1),
        read: line.includes('(read)')
      }
    })
}