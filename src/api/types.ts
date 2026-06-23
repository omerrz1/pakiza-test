export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export type UserRole = 'user' | 'admin' | 'moderator';

export interface AdminUser {
  id: string;
  phone: string | null;
  email: string | null;
  role: UserRole;
  is_active: boolean;
  is_banned: boolean;
  is_phone_verified: boolean;
  created_at: string;
  last_seen_at: string | null;
}

export interface Analytics {
  total_users: number;
  active_users: number;
  banned_users: number;
  verified_users: number;
  new_users_7d: number;
  new_users_30d: number;
  total_matches: number;
  total_messages: number;
  total_conversations: number;
  premium_subscribers: number;
  gold_subscribers: number;
  open_reports: number;
  open_support: number;
  total_events: number;
  total_articles: number;
}

export type ReportReason =
  | 'spam'
  | 'fake_profile'
  | 'harassment'
  | 'inappropriate_content'
  | 'underage'
  | 'scam'
  | 'other';

export type ReportStatus = 'open' | 'reviewed' | 'resolved' | 'dismissed';

export interface Report {
  id: string;
  reported_id: string;
  reason: ReportReason;
  status: ReportStatus;
  created_at: string;
}

export type SupportKind = 'contact' | 'support';
export type SupportStatus = 'open' | 'resolved';

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  kind: SupportKind;
  status: SupportStatus;
  resolution_note: string | null;
  resolved_at: string | null;
  created_at: string;
}

export interface MessageResponse {
  message: string;
}
