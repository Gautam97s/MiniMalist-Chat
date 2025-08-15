import { NextResponse } from 'next/server'
import fs from 'fs/promises' // Using promises API for better async handling
import path from 'path'
import { z } from 'zod' // For runtime validation
import { ChatMessage } from '@/lib/types'

const OUTPUT_DIR = path.join(process.cwd(), 'output')

// Zod schema for runtime validation
const messageSchema = z.object({
  id: z.string(),
  content: z.string(),
  sender: z.string(),
  timestamp: z.string(),
  isMe: z.boolean(),
  read: z.boolean()
})

const requestSchema = z.object({
  chatId: z.string().min(1, "Chat ID is required"),
  messages: z.array(messageSchema).min(1, "Messages array cannot be empty")
})

export async function POST(request: Request) {
  try {
    // Parse and validate request body
    const body = await request.json()
    const result = requestSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: result.error.flatten() },
        { status: 400 }
      )
    }

    const { chatId, messages } = result.data

    // Ensure directory exists
    await fs.mkdir(OUTPUT_DIR, { recursive: true })

    const filePath = path.join(OUTPUT_DIR, `${chatId}.txt`)
    const content = messages.map((msg: ChatMessage) =>
      `[${msg.timestamp}] ${msg.sender}: ${msg.content}${msg.read ? ' (read)' : ''}`
    ).join('\n')

    await fs.writeFile(filePath, content)
    
    return NextResponse.json({ 
      success: true,
      savedPath: filePath.replace(process.cwd(), '') // Return relative path
    })

  } catch (error) {
    console.error('Failed to save chat:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to save chat'
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: errorMessage 
      },
      { status: 500 }
    )
  }
}