
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '@/lib/translations';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export type ChatSession = {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: Date;
};

type ChatContextType = {
  currentSessionId: string | null;
  messages: Message[];
  sessions: ChatSession[];
  isLoading: boolean;
  addMessage: (content: string, role: 'user' | 'assistant') => void;
  startNewChat: () => void;
  loadSession: (sessionId: string) => void;
  setIsLoading: (loading: boolean) => void;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('nyaysathi_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert ISO strings back to Date objects
        const formatted = parsed.map((s: any) => ({
          ...s,
          updatedAt: new Date(s.updatedAt),
          messages: s.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
        }));
        setSessions(formatted);
      } catch (e) {
        console.error("Failed to parse chat history", e);
      }
    }
  }, []);

  // Sync sessions to localStorage
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('nyaysathi_chat_history', JSON.stringify(sessions));
    }
  }, [sessions]);

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const messages = currentSession?.messages || [];

  const startNewChat = () => {
    setCurrentSessionId(null);
  };

  const loadSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
  };

  const addMessage = (content: string, role: 'user' | 'assistant') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role,
      content,
      timestamp: new Date(),
    };

    setSessions(prev => {
      let activeId = currentSessionId;
      let newSessions = [...prev];

      // If no active session, create one
      if (!activeId) {
        activeId = Date.now().toString();
        setCurrentSessionId(activeId);
        newSessions.unshift({
          id: activeId,
          title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
          messages: [newMessage],
          updatedAt: new Date(),
        });
      } else {
        // Update existing session
        newSessions = newSessions.map(s => {
          if (s.id === activeId) {
            return {
              ...s,
              messages: [...s.messages, newMessage],
              updatedAt: new Date(),
            };
          }
          return s;
        });
      }

      return newSessions;
    });
  };

  return (
    <ChatContext.Provider value={{ 
      currentSessionId, 
      messages, 
      sessions, 
      isLoading, 
      addMessage, 
      startNewChat, 
      loadSession,
      setIsLoading
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
