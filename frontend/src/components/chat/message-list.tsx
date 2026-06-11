"use client";

import * as React from "react";
import { MessageBubble } from "@/components/chat/message-bubble";
import type { Message } from "@/lib/types";

export function MessageList({
  messages,
  streaming,
}: {
  messages: Message[];
  streaming: boolean;
}) {
  const bottomRef = React.useRef<HTMLDivElement>(null);

  // Keep the latest message in view as tokens stream in.
  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, streaming]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
      {messages.map((m, i) => (
        <MessageBubble
          key={m.id}
          message={m}
          streaming={streaming && i === messages.length - 1 && m.role === "assistant"}
        />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
