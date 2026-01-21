export interface User {
  id: string;
  email: string;
  username: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  onboarding_completed: boolean;
  created_at?: string;
}

export interface Post {
  id: string;
  content: string;
  image_urls: string[];
  platforms: string[];
  status: 'draft' | 'posting' | 'posted' | 'failed';
  created_at: string;
  posted_at?: string;
  platform_post_ids: Record<string, string>;
  errors: Record<string, string>;
}

export interface SocialAccount {
  id: string;
  platform: string;
  username: string;
  is_active: boolean;
  connected_at: string;
  profile_picture?: string;
}

export interface Platform {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface OnboardingStatus {
  onboarding_completed: boolean;
  steps: {
    welcome: boolean;
    connect_accounts: boolean;
    create_first_post: boolean;
  };
  connected_accounts_count: number;
}
