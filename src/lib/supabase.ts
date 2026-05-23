import { createClient } from "@supabase/supabase-js";

// Retrieve Supabase credentials supporting both standard NextJS and Vite conventions
const env = (import.meta as any).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Create the Supabase Client. If missing API keys, we still create a placeholder client or return null so it doesn't crash.
export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

export interface Lead {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
  created_at?: string;
}

export async function saveLead(lead: Lead) {
  if (!isSupabaseConfigured || !supabase) {
    console.warn("Supabase is not configured yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY first.");
    const savedLeads = JSON.parse(localStorage.getItem("devistic_leads") || "[]");
    savedLeads.push({
      id: Math.random().toString(36).substring(2, 11),
      ...lead,
      created_at: new Date().toISOString()
    });
    localStorage.setItem("devistic_leads", JSON.stringify(savedLeads));
    return { data: lead, error: null, fallbackUsed: true };
  }

  try {
    const { data, error } = await supabase
      .from("leads")
      .insert([lead])
      .select();
    
    return { data, error, fallbackUsed: false };
  } catch (error: any) {
    console.error("Failed to insert lead standard: ", error);
    return { data: null, error: error?.message || error, fallbackUsed: false };
  }
}
