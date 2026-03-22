'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { sendMessage, getConversations, getChatHistory } from '@/lib/api';
import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';
import ChatInput from '@/components/ChatInput';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  title: string;
  createdAt: string;
}

export default function ChatPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchConversations = useCallback(async () => {
    try {
      const { conversations: list } = await getConversations();
      setConversations(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load conversations');
    }
  }, []);

  const loadConversation = useCallback(async (id: string) => {
    try {
      setError('');
      const { messages: msgs } = await getChatHistory(id);
      setMessages(msgs);
      setCurrentConversationId(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load conversation');
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) fetchConversations();
  }, [user, fetchConversations]);

  const handleNewChat = () => {
    setCurrentConversationId(null);
    setMessages([]);
    setError('');
  };

  const handleSelectConversation = (id: string) => {
    loadConversation(id);
  };

  const handleSendMessage = async (content: string) => {
    setIsLoading(true);
    setError('');
    try {
      const res = await sendMessage(currentConversationId, content);
      setMessages((prev) => [
        ...prev,
        res.userMessage,
        res.assistantMessage,
      ]);
      setCurrentConversationId(res.conversationId);
      if (!currentConversationId) {
        setConversations((prev) => [
          {
            id: res.conversationId,
            title: content.slice(0, 50) + (content.length > 50 ? '...' : ''),
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-chat-bg">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="h-screen flex bg-chat-bg">
      <Sidebar
        conversations={conversations}
        currentId={currentConversationId}
        onSelect={handleSelectConversation}
        onNewChat={handleNewChat}
        onRefresh={fetchConversations}
      />
      <main className="flex-1 flex flex-col min-w-0">
        {error && (
          <div className="px-4 py-2 bg-red-900/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}
        <ChatArea messages={messages} isLoading={isLoading} />
        <ChatInput onSend={handleSendMessage} disabled={isLoading} />
      </main>
    </div>
  );
}
