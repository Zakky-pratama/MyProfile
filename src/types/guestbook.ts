export type OAuthProvider = "github" | "google";

export interface GuestbookEntry {
  id: string;
  user_id: string;
  author_name: string;
  author_avatar: string | null;
  provider: OAuthProvider;
  message: string;
  created_at: string;
}

export interface AuthUser {
  id: string;
  email: string | null;
  name: string;
  avatarUrl: string | null;
  provider: OAuthProvider;
}
