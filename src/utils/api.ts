import { projectId, publicAnonKey } from './supabase/info';
// ADD BELOW your existing api export (or add as api.callChatbot)
export type ChatbotMessage = { role: 'user' | 'ai'; text: string };

export async function callChatbot(
  payload: { messages: { role: 'user' | 'ai'; text: string }[]; system?: string; model?: string; temperature?: number; maxOutputTokens?: number },
  token?: string
) {
  // IMPORTANT: your server route is `${PREFIX}/chat`
  return api.post('/chat', payload, token) as Promise<{ text: string }>;
}



const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-49c1fd0b`;

export const api = {
  async get(endpoint: string, token?: string) {
    const headers: HeadersInit = {
      Authorization: `Bearer ${token || publicAnonKey}`,
    };
    const res = await fetch(`${BASE_URL}${endpoint}`, { headers });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  async post(endpoint: string, body: any, token?: string) {
    const headers: HeadersInit = {
      Authorization: `Bearer ${token || publicAnonKey}`,
      'Content-Type': 'application/json',
    };
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
};


