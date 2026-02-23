import { useState, useEffect, useCallback } from 'react';
import { Message, ChatSession } from '@/types/ai-agent';

export const useAIChat = () => {
  const [sessionId, setSessionId] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedSession = localStorage.getItem('ai-chat-session');
    if (storedSession) {
      try {
        const session: ChatSession = JSON.parse(storedSession);
        setSessionId(session.id);
        setMessages(session.messages.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        })));
      } catch (error) {
        console.error('Error parsing stored session:', error);
        initializeNewSession();
      }
    } else {
      initializeNewSession();
    }
  }, []);

  const initializeNewSession = useCallback(() => {
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setSessionId(newSessionId);
    
    const welcomeMessage: Message = {
      id: `msg_${Date.now()}`,
      content: 'Welcome to CoEngineer AI Assistant. How can I help you with your software development needs today?',
      role: 'assistant',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  const saveSession = useCallback((updatedMessages: Message[]) => {
    const session: ChatSession = {
      id: sessionId,
      messages: updatedMessages,
      createdAt: new Date(),
      lastActivity: new Date()
    };
    localStorage.setItem('ai-chat-session', JSON.stringify(session));
  }, [sessionId]);

  const addMessage = useCallback((message: Message) => {
    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    saveSession(updatedMessages);
    return updatedMessages;
  }, [messages, saveSession]);

  const clearSession = useCallback(() => {
    setMessages([{
      id: `msg_${Date.now()}`,
      content: 'Chat history cleared. How can I help you today?',
      role: 'assistant',
      timestamp: new Date()
    }]);
    localStorage.removeItem('ai-chat-session');
  }, []);

  return {
    sessionId,
    messages,
    isLoading,
    setIsLoading,
    addMessage,
    clearSession,
    initializeNewSession
  };
};
