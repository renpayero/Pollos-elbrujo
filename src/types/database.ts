export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      configuracion: {
        Row: {
          clave: string
          descripcion: string | null
          id: string
          updated_at: string
          valor: string
        }
        Insert: {
          clave: string
          descripcion?: string | null
          id?: string
          updated_at?: string
          valor: string
        }
        Update: {
          clave?: string
          descripcion?: string | null
          id?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      items_pedido: {
        Row: {
          cantidad: number
          created_at: string
          id: string
          pedido_id: string
          producto_id: string | null
          producto_nombre: string
          producto_precio: number
          subtotal: number
        }
        Insert: {
          cantidad: number
          created_at?: string
          id?: string
          pedido_id: string
          producto_id?: string | null
          producto_nombre: string
          producto_precio: number
          subtotal: number
        }
        Update: {
          cantidad?: number
          created_at?: string
          id?: string
          pedido_id?: string
          producto_id?: string | null
          producto_nombre?: string
          producto_precio?: number
          subtotal?: number
        }
        Relationships: [
          {
            foreignKeyName: "items_pedido_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "items_pedido_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos: {
        Row: {
          cliente_direccion: string | null
          cliente_email: string | null
          cliente_nombre: string
          cliente_telefono: string
          costo_envio: number
          created_at: string
          descuento: number | null
          estado: string
          id: string
          metodo_pago: string
          mp_payment_id: string | null
          mp_preference_id: string | null
          mp_status: string | null
          subtotal: number
          total: number
          updated_at: string
          user_id: string | null
          webhook_data: Json | null
          whatsapp_enviado: boolean | null
          whatsapp_enviado_at: string | null
        }
        Insert: {
          cliente_direccion?: string | null
          cliente_email?: string | null
          cliente_nombre: string
          cliente_telefono: string
          costo_envio: number
          created_at?: string
          descuento?: number | null
          estado?: string
          id?: string
          metodo_pago: string
          mp_payment_id?: string | null
          mp_preference_id?: string | null
          mp_status?: string | null
          subtotal: number
          total: number
          updated_at?: string
          user_id?: string | null
          webhook_data?: Json | null
          whatsapp_enviado?: boolean | null
          whatsapp_enviado_at?: string | null
        }
        Update: {
          cliente_direccion?: string | null
          cliente_email?: string | null
          cliente_nombre?: string
          cliente_telefono?: string
          costo_envio?: number
          created_at?: string
          descuento?: number | null
          estado?: string
          id?: string
          metodo_pago?: string
          mp_payment_id?: string | null
          mp_preference_id?: string | null
          mp_status?: string | null
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string | null
          webhook_data?: Json | null
          whatsapp_enviado?: boolean | null
          whatsapp_enviado_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      productos: {
        Row: {
          activo: boolean | null
          categoria: string
          created_at: string
          descripcion: string | null
          id: string
          imagen_url: string | null
          nombre: string
          precio: number
          stock_quantity: number
          tooltip_info: string | null
          updated_at: string
          variante: string | null
        }
        Insert: {
          activo?: boolean | null
          categoria: string
          created_at?: string
          descripcion?: string | null
          id?: string
          imagen_url?: string | null
          nombre: string
          precio: number
          stock_quantity?: number
          tooltip_info?: string | null
          updated_at?: string
          variante?: string | null
        }
        Update: {
          activo?: boolean | null
          categoria?: string
          created_at?: string
          descripcion?: string | null
          id?: string
          imagen_url?: string | null
          nombre?: string
          precio?: number
          stock_quantity?: number
          tooltip_info?: string | null
          updated_at?: string
          variante?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          apellido: string
          created_at: string
          direccion: string | null
          email: string
          id: string
          is_admin: boolean | null
          nombre: string
          telefono: string
          updated_at: string
        }
        Insert: {
          apellido: string
          created_at?: string
          direccion?: string | null
          email: string
          id: string
          is_admin?: boolean | null
          nombre: string
          telefono: string
          updated_at?: string
        }
        Update: {
          apellido?: string
          created_at?: string
          direccion?: string | null
          email?: string
          id?: string
          is_admin?: boolean | null
          nombre?: string
          telefono?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Helper types
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Inserts<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type Updates<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']
