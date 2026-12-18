import {createClient} from '@supabase/supabase-js';
const env=import.meta.env;export const backend=env.VITE_SUPABASE_URL&&env.VITE_SUPABASE_ANON_KEY?createClient(env.VITE_SUPABASE_URL,env.VITE_SUPABASE_ANON_KEY):null;
export async function uploadSnapshot(user:string,data:unknown){if(!backend)return;const {error}=await backend.from('fitness_snapshots').upsert({user_id:user,data,updated_at:new Date().toISOString()});if(error)throw error;}
