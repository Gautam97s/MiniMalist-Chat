import { create } from "zustand";
import { ChatMessage, Chat, ChatStore } from "./types";

// Optional: Fetch messages from the backend
async function fetchChatFromServer(chatId: string): Promise<ChatMessage[]> {
  try {
    const res = await fetch(`/api/chat/load?chatId=${chatId}`);
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch chat:", err);
    return [];
  }
}

export const useChatStore = create<ChatStore>((set, get) => ({
  chats: [], // Initialize empty, fetch later
  selectedChat: null,

  selectChat: (chatId : string | null) => {
    set((state) => ({
      chats: state.chats.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              unread: 0,
              messages: chat.messages.map((m) => ({ ...m, read: true })),
            }
          : chat
      ),
      selectedChat: chatId,
    }));
  },

  searchChats: (query) => {
    return get().chats.filter(
      (chat) =>
        chat.name.toLowerCase().includes(query.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(query.toLowerCase())
    );
  },

  createChat: (name) => {
    const newChat: Chat = {
      id: Date.now().toString(),
      name,
      lastMessage: "",
      unread: 0,
      messages: [],
    };

    set((state) => ({
      chats: [...state.chats, newChat],
    }));
  },

  addMessage: async (chatId, message) => {
    const newMessage: ChatMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      read: false,
    };

    set((state) => {
      const updatedChats = state.chats.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              lastMessage: message.content,
              messages: [...chat.messages, newMessage],
            }
          : chat
      );
      return { chats: updatedChats };
    });

    const chat = get().chats.find((c) => c.id === chatId);
    if (chat) {
      await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId,
          messages: chat.messages,
        }),
      });
    }
  },

  // Load chat from server
  loadChat: async (chatId : string, name: string = "New Chat") => {
    const messages = await fetchChatFromServer(chatId);
    const last = messages.length > 0 ? messages[messages.length - 1].content : "";

    set((state) => ({
      chats: [
        ...state.chats.filter((c) => c.id !== chatId),
        {
          id: chatId,
          name,
          lastMessage: last,
          unread: 0,
          messages,
        },
      ],
    }));
  },
}));
