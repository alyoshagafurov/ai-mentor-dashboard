"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Markdown } from "@/components/chat/markdown";
import { useAuth } from "@/store/auth-provider";
import { initials } from "@/lib/utils";
import type { Message } from "@/lib/types";

export function MessageBubble({
  message,
  streaming,
}: {
  message: Message;
  streaming?: boolean;
}) {
  const { user } = useAuth();
  const isUser = message.role === "user";
  const showTyping = !isUser && streaming && !message.content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      {isUser ? (
        <Avatar className="size-8 shrink-0 border border-border">
          <AvatarFallback className="text-[11px]">
            {initials(user?.full_name ?? "You")}
          </AvatarFallback>
        </Avatar>
      ) : (
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,oklch(0.62_0.22_285),oklch(0.6_0.2_330))] text-white shadow-md shadow-primary/30">
          <Sparkles className="size-4" />
        </span>
      )}

      {/* Content */}
      <div
        className={`max-w-[min(85%,42rem)] rounded-2xl px-4 py-3 ${
          isUser
            ? "rounded-tr-sm bg-primary text-primary-foreground"
            : "rounded-tl-sm border border-border bg-card/70 backdrop-blur-sm"
        }`}
      >
        {showTyping ? (
          <TypingDots />
        ) : isUser ? (
          <p className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content}
          </p>
        ) : (
          <>
            <Markdown content={message.content} />
            {streaming && (
              <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse rounded-full bg-primary" />
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-2 animate-bounce rounded-full bg-muted-foreground/60"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}
