'use client';

import React from 'react';
import { useAuth } from '@/lib/AuthContext';

interface Conversation {
  id: string;
  title: string;
  createdAt: string;
}

interface SidebarProps {
  conversations: Conversation[];
  currentId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onRefresh: () => void;
}

export default function Sidebar({
  conversations,
  currentId,
  onSelect,
  onNewChat,
  onRefresh,
}: SidebarProps) {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 min-w-[256px] h-full flex flex-col bg-sidebar border-r border-border">
      <div className="p-3 border-b border-border">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-input-bg transition-colors text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-2 space-y-1">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={`w-full text-left px-3 py-2 rounded-lg truncate text-sm transition-colors ${
                currentId === conv.id ? 'bg-input-bg' : 'hover:bg-input-bg/70'
              }`}
            >
              {conv.title}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-border">
        <button
          onClick={onRefresh}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-input-bg transition-colors text-sm text-gray-400"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
        <div className="mt-2 px-3 py-2 text-xs text-gray-500 truncate">{user?.email}</div>
        <button
          onClick={logout}
          className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-900/30 transition-colors text-sm text-red-400"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Log out
        </button>
      </div>
    </aside>
  );
}
