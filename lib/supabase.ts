import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://your-project-url.supabase.co';
const supabaseAnonKey = 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export type Database = {
  public: {
    Tables: {
      plant_scans: {
        Row: {
          id: string;
          user_id: string;
          image_uri: string;
          plant_name: string | null;
          condition: string | null;
          advice: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          image_uri: string;
          plant_name?: string | null;
          condition?: string | null;
          advice?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          image_uri?: string;
          plant_name?: string | null;
          condition?: string | null;
          advice?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};