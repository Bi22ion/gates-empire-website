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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action_type: string
          admin_user_id: string | null
          details: Json | null
          id: string
          target_entity_id: string | null
          target_user_id: string | null
          timestamp: string | null
        }
        Insert: {
          action_type: string
          admin_user_id?: string | null
          details?: Json | null
          id?: string
          target_entity_id?: string | null
          target_user_id?: string | null
          timestamp?: string | null
        }
        Update: {
          action_type?: string
          admin_user_id?: string | null
          details?: Json | null
          id?: string
          target_entity_id?: string | null
          target_user_id?: string | null
          timestamp?: string | null
        }
        Relationships: []
      }
      card_renewals: {
        Row: {
          created_at: string | null
          fee_amount: number | null
          fee_waived: boolean | null
          id: string
          paid_at: string | null
          renewal_year: number
          transactions_in_period: number | null
          user_id: string
          waive_reason: string | null
        }
        Insert: {
          created_at?: string | null
          fee_amount?: number | null
          fee_waived?: boolean | null
          id?: string
          paid_at?: string | null
          renewal_year: number
          transactions_in_period?: number | null
          user_id: string
          waive_reason?: string | null
        }
        Update: {
          created_at?: string | null
          fee_amount?: number | null
          fee_waived?: boolean | null
          id?: string
          paid_at?: string | null
          renewal_year?: number
          transactions_in_period?: number | null
          user_id?: string
          waive_reason?: string | null
        }
        Relationships: []
      }
      enterprise_leads: {
        Row: {
          company_name: string
          company_size: string | null
          contact_email: string
          created_at: string | null
          estimated_budget_usd: number | null
          id: string
          message: string | null
          required_stack: Json | null
          status: string | null
          tier_score: number | null
        }
        Insert: {
          company_name: string
          company_size?: string | null
          contact_email: string
          created_at?: string | null
          estimated_budget_usd?: number | null
          id?: string
          message?: string | null
          required_stack?: Json | null
          status?: string | null
          tier_score?: number | null
        }
        Update: {
          company_name?: string
          company_size?: string | null
          contact_email?: string
          created_at?: string | null
          estimated_budget_usd?: number | null
          id?: string
          message?: string | null
          required_stack?: Json | null
          status?: string | null
          tier_score?: number | null
        }
        Relationships: []
      }
      internal_ledger: {
        Row: {
          balance_usd: number
          created_at: string | null
          id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          balance_usd?: number
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          balance_usd?: number
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ledger_transactions: {
        Row: {
          amount_usd: number
          balance_after: number
          created_at: string | null
          description: string | null
          external_reference: string | null
          id: string
          is_withdrawal_eligible: boolean | null
          status: string | null
          transaction_type: string
          user_id: string
          withdrawal_available_at: string | null
        }
        Insert: {
          amount_usd: number
          balance_after: number
          created_at?: string | null
          description?: string | null
          external_reference?: string | null
          id?: string
          is_withdrawal_eligible?: boolean | null
          status?: string | null
          transaction_type: string
          user_id: string
          withdrawal_available_at?: string | null
        }
        Update: {
          amount_usd?: number
          balance_after?: number
          created_at?: string | null
          description?: string | null
          external_reference?: string | null
          id?: string
          is_withdrawal_eligible?: boolean | null
          status?: string | null
          transaction_type?: string
          user_id?: string
          withdrawal_available_at?: string | null
        }
        Relationships: []
      }
      nexus_jobs: {
        Row: {
          completed_at: string | null
          contract_value_usd: number
          created_at: string | null
          description: string
          employer_id: string
          fee_paid_usd: number | null
          id: string
          job_id: number
          required_skills: Json | null
          service_provider_id: string | null
          status: string
          title: string
          updated_at: string | null
        }
        Insert: {
          completed_at?: string | null
          contract_value_usd: number
          created_at?: string | null
          description: string
          employer_id: string
          fee_paid_usd?: number | null
          id?: string
          job_id?: number
          required_skills?: Json | null
          service_provider_id?: string | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          completed_at?: string | null
          contract_value_usd?: number
          created_at?: string | null
          description?: string
          employer_id?: string
          fee_paid_usd?: number | null
          id?: string
          job_id?: number
          required_skills?: Json | null
          service_provider_id?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      nexus_reviews: {
        Row: {
          id: string
          job_id: string
          rating: number
          review_date: string | null
          review_text: string | null
          reviewee_id: string
          reviewer_id: string
        }
        Insert: {
          id?: string
          job_id: string
          rating: number
          review_date?: string | null
          review_text?: string | null
          reviewee_id: string
          reviewer_id: string
        }
        Update: {
          id?: string
          job_id?: string
          rating?: number
          review_date?: string | null
          review_text?: string | null
          reviewee_id?: string
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexus_reviews_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "nexus_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      points_activity: {
        Row: {
          activity_type: string
          created_at: string | null
          description: string | null
          id: string
          metadata: Json | null
          points_earned: number | null
          points_spent: number | null
          user_id: string
        }
        Insert: {
          activity_type: string
          created_at?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          points_earned?: number | null
          points_spent?: number | null
          user_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          points_earned?: number | null
          points_spent?: number | null
          user_id?: string
        }
        Relationships: []
      }
      points_ledger: {
        Row: {
          created_at: string | null
          id: string
          lifetime_earned: number | null
          points_balance: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          lifetime_earned?: number | null
          points_balance?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          lifetime_earned?: number | null
          points_balance?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          category: string | null
          chamber_id: number | null
          client_type: string | null
          created_at: string
          description: string | null
          estimated_completion: string | null
          features: Json | null
          file_name: string | null
          id: string
          image_url: string | null
          owner_id: string | null
          preview_url: string | null
          price: number | null
          progress: number | null
          source_file_url: string | null
          status: string
          technologies: Json | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          chamber_id?: number | null
          client_type?: string | null
          created_at?: string
          description?: string | null
          estimated_completion?: string | null
          features?: Json | null
          file_name?: string | null
          id?: string
          image_url?: string | null
          owner_id?: string | null
          preview_url?: string | null
          price?: number | null
          progress?: number | null
          source_file_url?: string | null
          status: string
          technologies?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          chamber_id?: number | null
          client_type?: string | null
          created_at?: string
          description?: string | null
          estimated_completion?: string | null
          features?: Json | null
          file_name?: string | null
          id?: string
          image_url?: string | null
          owner_id?: string | null
          preview_url?: string | null
          price?: number | null
          progress?: number | null
          source_file_url?: string | null
          status?: string
          technologies?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          claimed_at: string | null
          created_at: string | null
          id: string
          referral_code: string
          referred_user_id: string | null
          referrer_id: string
          reward_amount_usd: number | null
          reward_claimed: boolean | null
        }
        Insert: {
          claimed_at?: string | null
          created_at?: string | null
          id?: string
          referral_code: string
          referred_user_id?: string | null
          referrer_id: string
          reward_amount_usd?: number | null
          reward_claimed?: boolean | null
        }
        Update: {
          claimed_at?: string | null
          created_at?: string | null
          id?: string
          referral_code?: string
          referred_user_id?: string | null
          referrer_id?: string
          reward_amount_usd?: number | null
          reward_claimed?: boolean | null
        }
        Relationships: []
      }
      roadmap: {
        Row: {
          boost_votes: number | null
          category: string | null
          created_at: string | null
          description: string
          id: string
          is_beta_available: boolean | null
          status: string
          title: string
          updated_at: string | null
        }
        Insert: {
          boost_votes?: number | null
          category?: string | null
          created_at?: string | null
          description: string
          id?: string
          is_beta_available?: boolean | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          boost_votes?: number | null
          category?: string | null
          created_at?: string | null
          description?: string
          id?: string
          is_beta_available?: boolean | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      subscription_tiers: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          started_at: string | null
          tier: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          started_at?: string | null
          tier: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          started_at?: string | null
          tier?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendors: {
        Row: {
          business_name: string
          created_at: string | null
          id: string
          is_approved: boolean | null
          payout_account_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          business_name: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          payout_account_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          business_name?: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          payout_account_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      virtual_cards: {
        Row: {
          acquisition_date: string | null
          acquisition_fee_paid: number | null
          annual_transactions_count: number | null
          card_last_4: string | null
          card_number_encrypted: string | null
          card_status: string
          created_at: string | null
          id: string
          kyc_verified: boolean | null
          kyc_verified_at: string | null
          last_renewal_date: string | null
          next_renewal_date: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          acquisition_date?: string | null
          acquisition_fee_paid?: number | null
          annual_transactions_count?: number | null
          card_last_4?: string | null
          card_number_encrypted?: string | null
          card_status?: string
          created_at?: string | null
          id?: string
          kyc_verified?: boolean | null
          kyc_verified_at?: string | null
          last_renewal_date?: string | null
          next_renewal_date?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          acquisition_date?: string | null
          acquisition_fee_paid?: number | null
          annual_transactions_count?: number | null
          card_last_4?: string | null
          card_number_encrypted?: string | null
          card_status?: string
          created_at?: string | null
          id?: string
          kyc_verified?: boolean | null
          kyc_verified_at?: string | null
          last_renewal_date?: string | null
          next_renewal_date?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
