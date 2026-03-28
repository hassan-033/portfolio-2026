import { useState } from 'react';
import { ChatMessage } from '../types';

export interface AIChatController {
  messages: ChatMessage[];
  isLoading: boolean;
  isOpen: boolean;
  sendMessage: (input: string) => Promise<void>;
  toggleChat: () => void;
  openChat: () => void;
}

const mockAnswers: string[] = [
  'Hassan builds AI-native full-stack solutions with clean, production-ready architecture.',
  'He blends computational physics intuition with practical ML system design.',
  'At Sysserve, he focuses on LLM integrations, workflow automation, and recruiter-friendly interfaces.',
];

const assistantReply = (): string => mockAnswers[Math.floor(Math.random() * mockAnswers.length)];

export const useAIChat = (): AIChatController => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const sendMessage = async (input: string): Promise<void> => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    await new Promise<void>((resolve) => {
      setTimeout(() => {
        const botMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: assistantReply(),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botMessage]);
        setIsLoading(false);
        resolve();
      }, 900);
    });
  };

  return {
    messages,
    isLoading,
    isOpen,
    sendMessage,
    toggleChat: () => setIsOpen((prev) => !prev),
    openChat: () => setIsOpen(true),
  };
};
