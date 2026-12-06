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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      bill_payments: {
        Row: {
          amount: number
          created_at: string
          due_date: string
          id: string
          item_id: string
          paid_at: string
          transaction_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          due_date: string
          id?: string
          item_id: string
          paid_at?: string
          transaction_id?: string | null
          user_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          due_date?: string
          id?: string
          item_id?: string
          paid_at?: string
          transaction_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bill_payments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "recurring_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_payments_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      budgets: {
        Row: {
          category: string
          created_at: string
          id: string
          limit_amount: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          limit_amount: number
          user_id?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          limit_amount?: number
          user_id?: string
        }
        Relationships: []
      }
      credit_card_entries: {
        Row: {
          amount: number
          card_id: string
          created_at: string
          entry_date: string
          entry_type: string
          id: string
          note: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          card_id: string
          created_at?: string
          entry_date?: string
          entry_type: string
          id?: string
          note?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          card_id?: string
          created_at?: string
          entry_date?: string
          entry_type?: string
          id?: string
          note?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_card_entries_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "credit_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_cards: {
        Row: {
          created_at: string
          credit_limit: number
          due_day: number | null
          id: string
          last_four: string
          name: string
          statement_day: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credit_limit: number
          due_day?: number | null
          id?: string
          last_four: string
          name: string
          statement_day?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credit_limit?: number
          due_day?: number | null
          id?: string
          last_four?: string
          name?: string
          statement_day?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      debt_entries: {
        Row: {
          amount: number
          created_at: string
          debt_id: string
          given_at: string
          id: string
          location: string | null
          method: string | null
          note: string | null
          proof_path: string | null
          purpose: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          debt_id: string
          given_at?: string
          id?: string
          location?: string | null
          method?: string | null
          note?: string | null
          proof_path?: string | null
          purpose?: string | null
          user_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          debt_id?: string
          given_at?: string
          id?: string
          location?: string | null
          method?: string | null
          note?: string | null
          proof_path?: string | null
          purpose?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "debt_entries_debt_id_fkey"
            columns: ["debt_id"]
            isOneToOne: false
            referencedRelation: "debts"
            referencedColumns: ["id"]
          },
        ]
      }
      debt_payments: {
        Row: {
          amount: number
          debt_id: string
          id: string
          location: string | null
          method: string | null
          note: string | null
          paid_at: string
          proof_path: string | null
          purpose: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          debt_id: string
          id?: string
          location?: string | null
          method?: string | null
          note?: string | null
          paid_at?: string
          proof_path?: string | null
          purpose?: string | null
          user_id?: string
        }
        Update: {
          amount?: number
          debt_id?: string
          id?: string
          location?: string | null
          method?: string | null
          note?: string | null
          paid_at?: string
          proof_path?: string | null
          purpose?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "debt_payments_debt_id_fkey"
            columns: ["debt_id"]
            isOneToOne: false
            referencedRelation: "debts"
            referencedColumns: ["id"]
          },
        ]
      }
      debts: {
        Row: {
          contact_phone: string | null
          created_at: string
          due_date: string | null
          id: string
          interest_rate: number
          kind: string
          monthly: number | null
          plan_amount: number | null
          plan_freq: string | null
          principal: number
          reason: string | null
          receipt_created_at: string | null
          receipt_number: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_phone?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          interest_rate?: number
          kind: string
          monthly?: number | null
          plan_amount?: number | null
          plan_freq?: string | null
          principal: number
          reason?: string | null
          receipt_created_at?: string | null
          receipt_number?: string | null
          title: string
          user_id?: string
        }
        Update: {
          contact_phone?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          interest_rate?: number
          kind?: string
          monthly?: number | null
          plan_amount?: number | null
          plan_freq?: string | null
          principal?: number
          reason?: string | null
          receipt_created_at?: string | null
          receipt_number?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      goal_contributions: {
        Row: {
          amount: number
          created_at: string
          goal_id: string
          id: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          goal_id: string
          id?: string
          note?: string | null
          user_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          goal_id?: string
          id?: string
          note?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_contributions_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
        ]
      }
      goals: {
        Row: {
          created_at: string
          id: string
          saved_amount: number
          target_amount: number
          target_date: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          saved_amount?: number
          target_amount: number
          target_date?: string | null
          title: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          saved_amount?: number
          target_amount?: number
          target_date?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      guru_request_quota: {
        Row: {
          day_count: number
          day_start: string
          kind: string
          minute_count: number
          minute_start: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          day_count?: number
          day_start: string
          kind: string
          minute_count?: number
          minute_start: string
          user_id: string
        }
        Update: {
          day_count?: number
          day_start?: string
          kind?: string
          minute_count?: number
          minute_start?: string
          user_id?: string
        }
        Relationships: []
      }
      guru_voice_quota: {
        Row: {
          request_count: number
          updated_at: string
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          request_count?: number
          updated_at?: string
          user_id: string
          window_start?: string
        }
        Update: {
          request_count?: number
          updated_at?: string
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount_inr: number
          created_at: string
          id: string
          order_id: string
          plan: string
          provider: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_inr: number
          created_at?: string
          id?: string
          order_id: string
          plan: string
          provider?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_inr?: number
          created_at?: string
          id?: string
          order_id?: string
          plan?: string
          provider?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          currency: string
          email: string | null
          full_name: string | null
          id: string
          language: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          full_name?: string | null
          id: string
          language?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          full_name?: string | null
          id?: string
          language?: string
          updated_at?: string
        }
        Relationships: []
      }
      recurring_items: {
        Row: {
          active: boolean
          amount: number
          category: string
          created_at: string
          freq: string
          id: string
          next_date: string
          note: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount: number
          category?: string
          created_at?: string
          freq: string
          id?: string
          next_date?: string
          note?: string | null
          type: string
          user_id?: string
        }
        Update: {
          active?: boolean
          amount?: number
          category?: string
          created_at?: string
          freq?: string
          id?: string
          next_date?: string
          note?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          plan: string
          price_inr: number
          status: string
          trial_ends_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          plan?: string
          price_inr?: number
          status?: string
          trial_ends_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          plan?: string
          price_inr?: number
          status?: string
          trial_ends_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          attachment_path: string | null
          card_id: string | null
          category: string
          created_at: string
          date: string
          id: string
          method: string | null
          note: string | null
          source: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          attachment_path?: string | null
          card_id?: string | null
          category?: string
          created_at?: string
          date?: string
          id?: string
          method?: string | null
          note?: string | null
          source?: string
          type: string
          user_id?: string
        }
        Update: {
          amount?: number
          attachment_path?: string | null
          card_id?: string | null
          category?: string
          created_at?: string
          date?: string
          id?: string
          method?: string | null
          note?: string | null
          source?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "credit_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      user_settings: {
        Row: {
          created_at: string
          currency: string
          fixed_expenses: number | null
          monthly_budget: number | null
          monthly_income: number | null
          savings_target: number | null
          theme: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          fixed_expenses?: number | null
          monthly_budget?: number | null
          monthly_income?: number | null
          savings_target?: number | null
          theme?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          fixed_expenses?: number | null
          monthly_budget?: number | null
          monthly_income?: number | null
          savings_target?: number | null
          theme?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      webhook_logs: {
        Row: {
          created_at: string
          event_type: string | null
          http_status: number | null
          id: string
          message: string | null
          order_id: string | null
          payload: Json | null
          provider: string
          signature_valid: boolean
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type?: string | null
          http_status?: number | null
          id?: string
          message?: string | null
          order_id?: string | null
          payload?: Json | null
          provider?: string
          signature_valid?: boolean
          status?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string | null
          http_status?: number | null
          id?: string
          message?: string | null
          order_id?: string | null
          payload?: Json | null
          provider?: string
          signature_valid?: boolean
          status?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      activate_pro: { Args: Record<PropertyKey, never>; Returns: undefined }
      apply_paid_order: { Args: { p_order_id: string }; Returns: string }
      bootstrap_account: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      consume_guru_quota: {
        Args: { p_kind: string }
        Returns: {
          allowed: boolean
          reason: string
          remaining_today: number
          retry_after: number
        }[]
      }
      consume_guru_voice_quota:
        | { Args: { _limit?: number; _window?: string }; Returns: boolean }
        | {
            Args: { _limit?: number; _user_id: string; _window?: string }
            Returns: boolean
          }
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
