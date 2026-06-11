"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PanelLeft } from "lucide-react";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { MessageList } from "@/components/chat/message-list";
import { Composer } from "@/components/chat/composer";
import { ChatEmptyState } from "@/components/chat/empty-state";
import { Button } from "@/components/ui/button";
import { useChat } from "@/hooks/use-chat";

export default function ChatPage() {
  const chat = useChat();
  const [historyOpen, setHistoryOpen] = React.useState(false);

  const handleSelect = (id: string) => {
    chat.selectSession(id);
    setHistoryOpen(false);
  };
  const handleNew = () => {
    chat.newSession();
    setHistoryOpen(false);
  };

  const isEmpty = chat.messages.length === 0;

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Desktop history */}
      <div className="hidden lg:block">
        <ChatSidebar
          sessions={chat.sessions}
          activeId={chat.activeId}
          loading={chat.loadingSessions}
          onSelect={handleSelect}
          onNew={handleNew}
          onDelete={chat.deleteSession}
        />
      </div>

      {/* Mobile history drawer */}
      <AnimatePresence>
        {historyOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setHistoryOpen(false)}
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 40 }}
              className="absolute inset-y-0 left-0"
            >
              <ChatSidebar
                sessions={chat.sessions}
                activeId={chat.activeId}
                loading={chat.loadingSessions}
                onSelect={handleSelect}
                onNew={handleNew}
                onDelete={chat.deleteSession}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Conversation */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex h-12 items-center gap-2 border-b border-border px-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setHistoryOpen(true)}
          >
            <PanelLeft className="size-4" />
          </Button>
          <span className="truncate text-sm font-medium">
            {chat.sessions.find((s) => s.id === chat.activeId)?.title ??
              "New conversation"}
          </span>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto">
          {isEmpty ? <ChatEmptyState /> : (
            <MessageList messages={chat.messages} streaming={chat.streaming} />
          )}
        </div>

        <div className="border-t border-border bg-background/60 p-4 backdrop-blur-xl">
          <Composer
            onSend={chat.sendMessage}
            streaming={chat.streaming}
            showSuggestions={isEmpty}
          />
        </div>
      </div>
    </div>
  );
}
