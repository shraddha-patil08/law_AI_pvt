'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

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
  addMessage: (content: string, role: 'user' | 'assistant') => string; // Returns the session ID used
  startNewChat: () => void;
  loadSession: (sessionId: string) => void;
  deleteSession: (sessionId: string) => void;
  setIsLoading: (loading: boolean) => void;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Use a ref to track the current ID to avoid stale closures in addMessage
  const currentIdRef = useRef<string | null>(null);

  // Sync ref with state
  useEffect(() => {
    currentIdRef.current = currentSessionId;
  }, [currentSessionId]);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('nyaysathi_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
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
    localStorage.setItem('nyaysathi_chat_history', JSON.stringify(sessions));
  }, [sessions]);

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const messages = currentSession?.messages || [];

  const startNewChat = () => {
    setCurrentSessionId(null);
    currentIdRef.current = null;
  };

  const loadSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    currentIdRef.current = sessionId;
  };

  const deleteSession = (sessionId: string) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    if (currentSessionId === sessionId) {
      startNewChat();
    }
  };

  const addMessage = (content: string, role: 'user' | 'assistant'): string => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(36).substring(7),
      role,
      content,
      timestamp: new Date(),
    };

    let targetSessionId = currentIdRef.current;

    setSessions(prev => {
      let newSessions = [...prev];

      // If no active session, create one
      if (!targetSessionId) {
        targetSessionId = Date.now().toString();
        // Update both state and ref immediately
        setCurrentSessionId(targetSessionId);
        currentIdRef.current = targetSessionId;

        newSessions.unshift({
          id: targetSessionId,
          title: content.slice(0, 40) + (content.length > 40 ? '...' : ''),
          messages: [newMessage],
          updatedAt: new Date(),
        });
      } else {
        // Update existing session
        newSessions = newSessions.map(s => {
          if (s.id === targetSessionId) {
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

    return targetSessionId || '';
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
      deleteSession,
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