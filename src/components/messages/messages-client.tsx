'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Send,
  Paperclip,
  Search,
  ArrowRight,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getMessagesAction, sendMessageAction } from '@/lib/actions/message';
import { messages } from '@/dictionaries/ar.json';
import { toast } from 'sonner';

interface Conversation {
  id: number;
  otherUserId: number;
  otherName: string;
  otherImage: string | null;
  otherJobTitle: string;
  lastMessage: string;
  lastMessageAt: string;
  updatedAt: string;
}

interface Message {
  id: number;
  content: string;
  senderId: number;
  createdAt: string;
  sender: {
    id: number;
    image: string | null;
    workerProfile?: { firstName: string; lastName: string } | null;
    customerProfile?: { firstName: string; lastName: string } | null;
  };
}

interface Props {
  conversations: Conversation[];
  currentUserId: number;
}

function timeAgo(dateStr: string) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return messages.time.now;
  if (diffMins < 60) return `${diffMins} ${messages.time.minutesAgo}`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} ${messages.time.hoursAgo}`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} ${messages.time.daysAgo}`;
  return new Date(dateStr).toLocaleDateString('ar-SA');
}

export default function MessagesClient({
  conversations,
  currentUserId,
}: Props) {
  const [convList, setConvList] = useState(conversations);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [messages_data, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [isPending, startTransition] = useTransition();
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = convList.filter((c) =>
    c.otherName.toLowerCase().includes(search.toLowerCase()),
  );

  async function openConversation(conv: Conversation) {
    setActiveConv(conv);
    setLoadingMessages(true);
    const res = await getMessagesAction(conv.id);
    if (res.success && res.data) {
      setMessages(res.data.messages ?? []);
    }
    setLoadingMessages(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages_data]);

  function handleSend() {
    if (!input.trim() || !activeConv) return;
    const content = input.trim();
    setInput('');

    // optimistic update
    const optimistic: Message = {
      id: Date.now(),
      content,
      senderId: currentUserId,
      createdAt: new Date().toISOString(),
      sender: { id: currentUserId, image: null },
    };
    setMessages((prev) => [...prev, optimistic]);

    startTransition(async () => {
      const res = await sendMessageAction(activeConv.id, { content });
      if (!res.success) {
        toast.error(res.message || messages.sendMessageFailed);
        setMessages((prev) => prev.filter((m) => m.id !== optimistic.id));
        setInput(content);
      } else {
        setConvList((prev) =>
          prev.map((c) =>
            c.id === activeConv.id
              ? {
                  ...c,
                  lastMessage: content,
                  lastMessageAt: new Date().toISOString(),
                }
              : c,
          ),
        );
      }
    });
  }

  return (
    <div
      className="flex h-[calc(100vh-120px)] bg-white rounded-2xl shadow-sm overflow-hidden"
      dir="rtl"
    >
      <div
        className={cn(
          'w-full lg:w-[340px] shrink-0 border-l border-slate-100 flex flex-col',
          activeConv ? 'hidden lg:flex' : 'flex',
        )}
      >
        <div className="px-5 py-4 border-b border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-lg">
              {convList.length}
            </span>
            <h2 className="font-bold text-slate-800">{messages.allMessages}</h2>
          </div>
          <div className="relative">
            <Search
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={messages.searchPlaceholder}
              className="w-full bg-slate-50 rounded-xl py-2.5 pr-9 pl-4 text-sm text-right outline-none placeholder:text-slate-400 focus:ring-1 focus:ring-[#00b2a9]/30"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-400">
              <MessageSquare size={28} strokeWidth={1.2} />
              <p className="text-sm">{messages.noConversations}</p>
            </div>
          ) : (
            filtered.map((conv) => (
              <button
                key={conv.id}
                onClick={() => openConversation(conv)}
                className={cn(
                  'w-full px-4 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors text-right border-b border-slate-50',
                  activeConv?.id === conv.id &&
                    'bg-[#00b2a9]/5 border-r-2 border-r-[#00b2a9]',
                )}
              >
                <div className="relative shrink-0">
                  <Avatar className="w-11 h-11">
                    <AvatarImage src={conv.otherImage ?? ''} />
                    <AvatarFallback className="bg-[#e6f7f6] text-[#26aba4] text-xs font-bold">
                      {conv.otherName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {timeAgo(conv.lastMessageAt)}
                    </span>
                    <p className="font-bold text-slate-800 text-sm truncate">
                      {conv.otherName}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span />
                    <p className="text-xs text-slate-500 truncate max-w-[180px]">
                      {conv.lastMessage || '...'}
                    </p>
                  </div>
                  <p className="text-[10px] text-slate-400 text-right">
                    {conv.otherJobTitle}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div
        className={cn(
          'flex-1 flex flex-col',
          !activeConv ? 'hidden lg:flex' : 'flex',
        )}
      >
        {!activeConv ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-400">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
              <MessageSquare size={28} className="text-slate-300" />
            </div>
            <p className="text-sm font-medium">{messages.chooseConversation}</p>
          </div>
        ) : (
          <>
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-3">
              <button
                onClick={() => setActiveConv(null)}
                className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <ArrowRight size={16} className="text-slate-500" />
              </button>

              <div className="flex-1 flex items-center gap-3 justify-end">
                <div className="text-right">
                  <p className="font-bold text-slate-800 text-sm">
                    {activeConv.otherName}
                  </p>
                  <p className="text-xs text-slate-400">
                    {activeConv.otherJobTitle}
                  </p>
                </div>
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={activeConv.otherImage ?? ''} />
                    <AvatarFallback className="bg-[#e6f7f6] text-[#26aba4] text-xs font-bold">
                      {activeConv.otherName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                </div>
              </div>

              <Button
                size="sm"
                variant="outline"
                className="border-slate-200 text-slate-600 rounded-xl text-xs gap-1.5 shrink-0"
              >
                {messages.profile}
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {loadingMessages ? (
                <div className="flex items-center justify-center h-full">
                  <div className="w-6 h-6 border-2 border-[#00b2a9] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : messages_data.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-400">
                  <p className="text-sm">{messages.startConversationText}</p>
                </div>
              ) : (
                messages_data.map((msg) => {
                  const isMine = msg.senderId === currentUserId;
                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        'flex items-end gap-2',
                        isMine ? 'flex-row' : 'flex-row-reverse',
                      )}
                    >
                      {!isMine && (
                        <Avatar className="w-8 h-8 shrink-0 mb-1">
                          <AvatarImage src={activeConv.otherImage ?? ''} />
                          <AvatarFallback className="bg-[#e6f7f6] text-[#26aba4] text-xs font-bold">
                            {activeConv.otherName[0]}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'max-w-[65%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
                          isMine
                            ? 'bg-slate-100 text-slate-700 rounded-br-sm'
                            : 'bg-[#00b2a9] text-white rounded-bl-sm',
                        )}
                      >
                        {msg.content}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 mb-1 shrink-0">
                        <Clock size={9} />
                        {timeAgo(msg.createdAt)}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            <div className="px-4 py-3 border-t border-slate-100">
              <div className="flex items-center gap-2 bg-slate-50 rounded-2xl px-4 py-2">
                <button className="text-slate-400 hover:text-[#00b2a9] transition-colors shrink-0">
                  <Paperclip size={18} />
                </button>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={messages.sendMessagePlaceholder}
                  className="flex-1 bg-transparent text-sm text-right outline-none placeholder:text-slate-400"
                  dir="rtl"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isPending}
                  className="w-9 h-9 bg-[#00b2a9] hover:bg-[#009e96] disabled:opacity-40 rounded-xl flex items-center justify-center transition-all active:scale-95 shrink-0"
                >
                  <Send size={15} className="text-white" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
