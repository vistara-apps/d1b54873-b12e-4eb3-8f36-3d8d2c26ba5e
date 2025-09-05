import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});

// Database types for better TypeScript support
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          username: string;
          bio: string | null;
          learning_interests: string[];
          farcaster_id: string | null;
          avatar: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          username: string;
          bio?: string | null;
          learning_interests?: string[];
          farcaster_id?: string | null;
          avatar?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          bio?: string | null;
          learning_interests?: string[];
          farcaster_id?: string | null;
          avatar?: string | null;
          updated_at?: string;
        };
      };
      learning_paths: {
        Row: {
          id: string;
          title: string;
          description: string;
          skill: string;
          resources: any[];
          difficulty: 'beginner' | 'intermediate' | 'advanced';
          estimated_time: string;
          enrolled_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          skill: string;
          resources?: any[];
          difficulty: 'beginner' | 'intermediate' | 'advanced';
          estimated_time: string;
          enrolled_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          skill?: string;
          resources?: any[];
          difficulty?: 'beginner' | 'intermediate' | 'advanced';
          estimated_time?: string;
          enrolled_count?: number;
          updated_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          author_id: string;
          content: string;
          type: 'question' | 'resource' | 'project_submission' | 'discussion';
          likes: number;
          tags: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_id: string;
          content: string;
          type: 'question' | 'resource' | 'project_submission' | 'discussion';
          likes?: number;
          tags?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          author_id?: string;
          content?: string;
          type?: 'question' | 'resource' | 'project_submission' | 'discussion';
          likes?: number;
          tags?: string[];
          updated_at?: string;
        };
      };
      comments: {
        Row: {
          id: string;
          post_id: string;
          author_id: string;
          content: string;
          likes: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          author_id: string;
          content: string;
          likes?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          post_id?: string;
          author_id?: string;
          content?: string;
          likes?: number;
          updated_at?: string;
        };
      };
      project_submissions: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string;
          submission_url: string;
          status: 'pending' | 'reviewed' | 'featured';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description: string;
          submission_url: string;
          status?: 'pending' | 'reviewed' | 'featured';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string;
          submission_url?: string;
          status?: 'pending' | 'reviewed' | 'featured';
          updated_at?: string;
        };
      };
      study_groups: {
        Row: {
          id: string;
          name: string;
          description: string;
          max_members: number;
          schedule: string;
          skill: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          max_members: number;
          schedule: string;
          skill: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          max_members?: number;
          schedule?: string;
          skill?: string;
          updated_at?: string;
        };
      };
      study_group_members: {
        Row: {
          id: string;
          group_id: string;
          user_id: string;
          joined_at: string;
        };
        Insert: {
          id?: string;
          group_id: string;
          user_id: string;
          joined_at?: string;
        };
        Update: {
          id?: string;
          group_id?: string;
          user_id?: string;
        };
      };
      feedback: {
        Row: {
          id: string;
          submission_id: string;
          reviewer_id: string;
          content: string;
          rating: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          submission_id: string;
          reviewer_id: string;
          content: string;
          rating: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          submission_id?: string;
          reviewer_id?: string;
          content?: string;
          rating?: number;
          updated_at?: string;
        };
      };
    };
  };
};

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type Inserts<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type Updates<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];
