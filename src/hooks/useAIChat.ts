import { useState, useCallback } from 'react';
import { ChatMessage, UseAIChatReturn } from '../types/Chat';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'init-msg',
  role: 'assistant',
  content: 'Hello! I am an AI assistant trained on Hassan Olaitan\'s portfolio. Ask me about his experience, projects, skills, or background in physics.',
  timestamp: new Date(),
};

export function useAIChat(): UseAIChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = useCallback(() => setIsOpen((prev) => !prev), []);

  const generateResponse = (input: string): string => {
    const query = input.toLowerCase();
    if (query.includes('experience') || query.includes('sysserve') || query.includes('intern')) {
      return "Hassan is currently a Full-Stack AI Engineer Intern at Sysserve, where he builds AI-powered full-stack solutions and integrates LLMs into production. He also co-founded Jahmo Startup Platform and does freelance frontend work.";
    }
    if (query.includes('project') || query.includes('portfolio')) {
      return "Hassan has worked on diverse projects including Sysserve LLM Integrations, the VisioX Smart Glasses Prototype (bridging physical computing and AI), the Jahmo Startup Platform, and the Ramlad Global Technologies Corporate Site.";
    }
    if (query.includes('skill') || query.includes('tech stack')) {
      return "His primary stack includes React, TypeScript, Tailwind CSS, Node.js, and Python. He specializes in AI/LLM integration, frontend architecture, and applied data science.";
    }
    if (query.includes('physics') || query.includes('science')) {
      return "As a 300-Level Computational Physics Student, Hassan bridges the gap between theoretical physics simulations and intelligent software interfaces, like in his VisioX Smart Glasses prototype.";
    }
    return "That's an excellent question! For more detailed inquiries about Hassan's background or potential opportunities, please reach out to him directly via email or LinkedIn.";
  };

  const sendMessage = useCallback((content: string) => {
    if (!content.trim()) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Mock API delay
    setTimeout(() => {
      const responseContent = generateResponse(userMsg.content);
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  }, []);

  return {
    messages,
    isTyping,
    isOpen,
    toggleChat,
    sendMessage,
  };
}
