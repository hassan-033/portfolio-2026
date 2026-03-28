export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface UseAIChatReturn {
  messages: ChatMessage[];
  isTyping: boolean;
  isOpen: boolean;
  toggleChat: () => void;
  sendMessage: (content: string) => void;
}
