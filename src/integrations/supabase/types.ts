export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          category: string
          created_at: string
          id: string
          image_url: string
          published: boolean
          slug: string
          translations: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          image_url?: string
          published?: boolean
          slug: string
          translations?: NonNullable<Json>
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          image_url?: string
          published?: boolean
          slug?: string
          translations?: NonNullable<Json>
        }
        Relationships: []
      }
      halal_certificate_history: {
        Row: {
          action: string
          certificate_id: string
          changed_by: string | null
          changes: NonNullable<Json>
          created_at: string
          id: string
          new_status: string | null
          previous_status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          certificate_id: string
          changed_by?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          new_status?: string | null
          previous_status?: string | null
        }
        Update: {
          action?: string
          certificate_id?: string
          changed_by?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          new_status?: string | null
          previous_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "halal_certificate_history_certificate_id_fkey"
            columns: ["certificate_id"]
            isOneToOne: false
            referencedRelation: "halal_certificates"
            referencedColumns: ["id"]
          },
        ]
      }
      halal_certificates: {
        Row: {
          certificate_number: string
          certificate_pdf_url: string
          certification_standard: string
          certification_status: string
          company_name: string
          created_at: string
          expiry_date: string | null
          facility_name: string
          id: string
          is_public: boolean
          issue_date: string | null
          issuing_body: string
          next_audit_date: string | null
          product_category: string
          product_name: string
          public_notes: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certificate_number: string
          certificate_pdf_url?: string
          certification_standard?: string
          certification_status?: string
          company_name: string
          created_at?: string
          expiry_date?: string | null
          facility_name?: string
          id?: string
          is_public?: boolean
          issue_date?: string | null
          issuing_body?: string
          next_audit_date?: string | null
          product_category?: string
          product_name?: string
          public_notes?: string
          updated_at?: string
        }
        Update: {
          certificate_number?: string
          certificate_pdf_url?: string
          certification_standard?: string
          certification_status?: string
          company_name?: string
          created_at?: string
          expiry_date?: string | null
          facility_name?: string
          id?: string
          is_public?: boolean
          issue_date?: string | null
          issuing_body?: string
          next_audit_date?: string | null
          product_category?: string
          product_name?: string
          public_notes?: string
          updated_at?: string
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          email: string
          id: string
          kind: string
          language: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details: NonNullable<Json>
          email: string
          id?: string
          kind: string
          language: string
          name: string
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          email?: string
          id?: string
          kind?: string
          language?: string
          name?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string
          certification: string
          created_at: string
          documentation: string
          id: string
          image_url: string
          published: boolean
          slug: string
          translations: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          category: string
          certification?: string
          created_at?: string
          documentation?: string
          id?: string
          image_url?: string
          published?: boolean
          slug: string
          translations?: NonNullable<Json>
        }
        Update: {
          category?: string
          certification?: string
          created_at?: string
          documentation?: string
          id?: string
          image_url?: string
          published?: boolean
          slug?: string
          translations?: NonNullable<Json>
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          address: string
          email: string
          hours: string
          id: number
          legal_name: string
          socials: NonNullable<Json>
          tax_id: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          email?: string
          hours?: string
          id?: number
          legal_name?: string
          socials?: NonNullable<Json>
          tax_id?: string
          whatsapp?: string
        }
        Update: {
          address?: string
          email?: string
          hours?: string
          id?: number
          legal_name?: string
          socials?: NonNullable<Json>
          tax_id?: string
          whatsapp?: string
        }
        Relationships: []
      }
      submission_limits: {
        Row: {
          fingerprint: string
          last_at: string
        }
        ComputedFields: never
        Insert: {
          fingerprint: string
          last_at?: string
        }
        Update: {
          fingerprint?: string
          last_at?: string
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          consented_at: string
          email: string
          id: string
          language: string
        }
        ComputedFields: never
        Insert: {
          consented_at?: string
          email: string
          id?: string
          language: string
        }
        Update: {
          consented_at?: string
          email?: string
          id?: string
          language?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_submission: { Args: { _fingerprint: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
