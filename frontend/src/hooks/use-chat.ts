"use client";

import * as React from "react";
import { apiFetch, streamChat } from "@/lib/api";
import type { ChatSession, Message } from "@/lib/types";

interface SessionDetail extends ChatSession {
  messages: Message[];
}

function tempId() {
  return `tmp_${Math.random().toString(36).slice(2)}`;
}

export function useChat() {
  const [sessions, setSessions] = React.useState<ChatSession[]>([]);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [loadingSessions, setLoadingSessions] = React.useState(true);
  const [loadingMessages, setLoadingMessages] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);

  const loadSessions = React.useCallback(async () => {
    setLoadingSessions(true);
    try {
      const data = await apiFetch<ChatSession[]>("/v1/chat/sessions");
      setSessions(data);
      return data;
    } finally {
      setLoadingSessions(false);
    }
  }, []);

  React.useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const selectSession = React.useCallback(async (id: string) => {
    setActiveId(id);
    setLoadingMessages(true);
    try {
      const detail = await apiFetch<SessionDetail>(`/v1/chat/sessions/${id}`);
      setMessages(detail.messages);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  const newSession = React.useCallback(() => {
    setActiveId(null);
    setMessages([]);
  }, []);

  const sendMessage = React.useCallback(
    async (content: string) => {
      if (!content.trim() || streaming) return;

      // Ensure there is a session to write to.
      let sessionId = activeId;
      if (!sessionId) {
        const created = await apiFetch<ChatSession>("/v1/chat/sessions", {
          method: "POST",
          body: JSON.stringify({}),
        });
        sessionId = created.id;
        setActiveId(created.id);
        setSessions((prev) => [created, ...prev]);
      }

      const now = new Date().toISOString();
      const userMsg: Message = {
        id: tempId(),
        session_id: sessionId,
        role: "user",
        content,
        created_at: now,
      };
      const assistantMsg: Message = {
        id: tempId(),
        session_id: sessionId,
        role: "assistant",
        content: "",
        created_at: now,
      };
      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setStreaming(true);

      try {
        for await (const token of streamChat(sessionId, content)) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id
                ? { ...m, content: m.content + token }
                : m,
            ),
          );
        }
      } catch {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id && !m.content
              ? { ...m, content: "⚠️ Something went wrong. Please try again." }
              : m,
          ),
        );
      } finally {
        setStreaming(false);
        loadSessions();
      }
    },
    [activeId, streaming, loadSessions],
  );

  const deleteSession = React.useCallback(
    async (id: string) => {
      await apiFetch(`/v1/chat/sessions/${id}`, { method: "DELETE" });
      setSessions((prev) => prev.filter((s) => s.id !== id));
      if (activeId === id) {
        setActiveId(null);
        setMessages([]);
      }
    },
    [activeId],
  );

  const renameSession = React.useCallback(
    async (id: string, title: string) => {
      const updated = await apiFetch<ChatSession>(`/v1/chat/sessions/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ title }),
      });
      setSessions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, title: updated.title } : s)),
      );
    },
    [],
  );

  return {
    sessions,
    activeId,
    messages,
    loadingSessions,
    loadingMessages,
    streaming,
    selectSession,
    newSession,
    sendMessage,
    deleteSession,
    renameSession,
  };
}
