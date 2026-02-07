import { projectId, publicAnonKey } from './supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-49c1fd0b`;

export const api = {
  async get(endpoint: string, token?: string) {
    const headers: HeadersInit = {
      'Authorization': `Bearer ${token || publicAnonKey}`,
    };
    const res = await fetch(`${BASE_URL}${endpoint}`, { headers });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  async post(endpoint: string, body: any, token?: string) {
    const headers: HeadersInit = {
      'Authorization': `Bearer ${token || publicAnonKey}`,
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
