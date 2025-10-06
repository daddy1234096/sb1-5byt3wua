import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Pet = {
  id: string;
  name: string;
  type: 'animal' | 'plant';
  icon: string;
  description: string;
  created_at: string;
};

export type UserPet = {
  id: string;
  user_id: string | null;
  pet_id: string;
  nickname: string;
  health: number;
  happiness: number;
  hunger: number;
  last_fed: string;
  last_watered: string;
  last_played: string;
  adopted_at: string;
  created_at: string;
  pets?: Pet;
};
