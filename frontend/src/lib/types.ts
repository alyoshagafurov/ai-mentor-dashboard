/** Shared domain types — mirror the FastAPI Pydantic schemas. */

export type Role = "user" | "admin";
export type Plan = "free" | "pro" | "enterprise";
export type SubscriptionStatus = "active" | "trialing" | "canceled" | "past_due";
export type MessageRole = "user" | "assistant" | "system";

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role: Role;
  plan: Plan;
  is_active: boolean;
  created_at: string;
}

export interface AuthTokens {
  access_token: string;
  token_type: string;
  user: User;
}

export interface ChatSession {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  message_count: number;
  last_message_preview?: string | null;
}

export interface Message {
  id: string;
  session_id: string;
  role: MessageRole;
  content: string;
  created_at: string;
  tokens?: number | null;
}

export interface Subscription {
  id: string;
  plan: Plan;
  status: SubscriptionStatus;
  current_period_end: string;
  seats: number;
  amount: number;
}

export interface UsageStat {
  label: string;
  used: number;
  limit: number;
  unit: string;
}

export interface ActivityPoint {
  date: string;
  messages: number;
  tokens: number;
}

export interface NamedValue {
  name: string;
  value: number;
}

export interface RecentActivityItem {
  id: string;
  type: string;
  title: string;
  description: string;
  created_at: string;
}

export interface DashboardOverview {
  stats: {
    total_messages: number;
    messages_delta: number;
    active_sessions: number;
    sessions_delta: number;
    tokens_used: number;
    tokens_delta: number;
    streak_days: number;
    streak_delta: number;
  };
  activity: ActivityPoint[];
  skill_distribution: NamedValue[];
  recent_activity: RecentActivityItem[];
  usage: UsageStat[];
}

export interface AdminTotals {
  users: number;
  users_delta: number;
  mrr: number;
  mrr_delta: number;
  active_today: number;
  active_delta: number;
  messages_total: number;
  messages_delta: number;
}

export interface SignupPoint {
  date: string;
  count: number;
}

export interface AdminOverview {
  totals: AdminTotals;
  signups: SignupPoint[];
  plan_breakdown: NamedValue[];
  recent_users: User[];
}
