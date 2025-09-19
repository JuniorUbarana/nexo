// src/types/index.ts
export type Profile = {
  id: string;
  updated_at: string | null;
  full_name: string | null;
  department: string | null;
  whatsapp: string | null;
  avatar_url: string | null;
  // NOVO CAMPO UNIFICADO
  location: string | null;
};