// Tipos generados de la base de datos del CMS. No editar a mano: npm run db:types

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      aliados: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          creado_en: string;
          estado: Database['public']['Enums']['estado_contenido'];
          id: string;
          logo: NonNullable<Json>;
          nombre: string;
          orden: number;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
          id?: string;
          logo: NonNullable<Json>;
          nombre: string;
          orden?: number;
          url?: string | null;
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
          id?: string;
          logo?: NonNullable<Json>;
          nombre?: string;
          orden?: number;
          url?: string | null;
        };
        Relationships: [];
      };
      documentos: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          clave: string;
          contenido: NonNullable<Json>;
          creado_en: string;
          estado: Database['public']['Enums']['estado_contenido'];
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          clave: string;
          contenido?: NonNullable<Json>;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          clave?: string;
          contenido?: NonNullable<Json>;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
        };
        Relationships: [];
      };
      eventos: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          asistentes: number | null;
          creado_en: string;
          descripcion: string | null;
          estado: Database['public']['Enums']['estado_contenido'];
          fecha: string;
          galeria: NonNullable<Json>;
          id: string;
          imagen: Json | null;
          lugar: string | null;
          luma_url: string | null;
          pilar: string | null;
          ponentes: NonNullable<Json>;
          resumen: string;
          resumen_posterior: string | null;
          slug: string;
          solo_mes: boolean;
          titulo: string;
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          asistentes?: number | null;
          creado_en?: string;
          descripcion?: string | null;
          estado?: Database['public']['Enums']['estado_contenido'];
          fecha: string;
          galeria?: NonNullable<Json>;
          id?: string;
          imagen?: Json | null;
          lugar?: string | null;
          luma_url?: string | null;
          pilar?: string | null;
          ponentes?: NonNullable<Json>;
          resumen: string;
          resumen_posterior?: string | null;
          slug: string;
          solo_mes?: boolean;
          titulo: string;
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          asistentes?: number | null;
          creado_en?: string;
          descripcion?: string | null;
          estado?: Database['public']['Enums']['estado_contenido'];
          fecha?: string;
          galeria?: NonNullable<Json>;
          id?: string;
          imagen?: Json | null;
          lugar?: string | null;
          luma_url?: string | null;
          pilar?: string | null;
          ponentes?: NonNullable<Json>;
          resumen?: string;
          resumen_posterior?: string | null;
          slug?: string;
          solo_mes?: boolean;
          titulo?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'eventos_pilar_fkey';
            columns: ['pilar'];
            isOneToOne: false;
            referencedRelation: 'pilares';
            referencedColumns: ['slug'];
          },
        ];
      };
      logros: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          anio: number | null;
          creado_en: string;
          descripcion: string | null;
          estado: Database['public']['Enums']['estado_contenido'];
          id: string;
          imagen: Json | null;
          orden: number;
          titulo: string;
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          anio?: number | null;
          creado_en?: string;
          descripcion?: string | null;
          estado?: Database['public']['Enums']['estado_contenido'];
          id?: string;
          imagen?: Json | null;
          orden?: number;
          titulo: string;
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          anio?: number | null;
          creado_en?: string;
          descripcion?: string | null;
          estado?: Database['public']['Enums']['estado_contenido'];
          id?: string;
          imagen?: Json | null;
          orden?: number;
          titulo?: string;
        };
        Relationships: [];
      };
      mensajes: {
        Row: {
          asunto: string;
          correo: string;
          creado_en: string;
          id: string;
          mensaje: string;
          nombre: string;
          revisado: boolean;
        };
        ComputedFields: never;
        Insert: {
          asunto: string;
          correo: string;
          creado_en?: string;
          id?: string;
          mensaje: string;
          nombre: string;
          revisado?: boolean;
        };
        Update: {
          asunto?: string;
          correo?: string;
          creado_en?: string;
          id?: string;
          mensaje?: string;
          nombre?: string;
          revisado?: boolean;
        };
        Relationships: [];
      };
      perfiles: {
        Row: {
          correo: string;
          creado_en: string;
          id: string;
          nombre: string;
          rol: Database['public']['Enums']['rol_cms'];
        };
        ComputedFields: never;
        Insert: {
          correo: string;
          creado_en?: string;
          id: string;
          nombre?: string;
          rol?: Database['public']['Enums']['rol_cms'];
        };
        Update: {
          correo?: string;
          creado_en?: string;
          id?: string;
          nombre?: string;
          rol?: Database['public']['Enums']['rol_cms'];
        };
        Relationships: [];
      };
      pilares: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          color: string;
          convocatoria_abierta: boolean;
          convocatoria_cierre: string | null;
          convocatoria_texto: string | null;
          creado_en: string;
          descripcion: string;
          descripcion_larga: string | null;
          estado: Database['public']['Enums']['estado_contenido'];
          icono: string;
          id: string;
          imagen: Json | null;
          lider_foto: Json | null;
          lider_nombre: string | null;
          nombre: string;
          orden: number;
          slug: string;
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          color: string;
          convocatoria_abierta?: boolean;
          convocatoria_cierre?: string | null;
          convocatoria_texto?: string | null;
          creado_en?: string;
          descripcion: string;
          descripcion_larga?: string | null;
          estado?: Database['public']['Enums']['estado_contenido'];
          icono: string;
          id?: string;
          imagen?: Json | null;
          lider_foto?: Json | null;
          lider_nombre?: string | null;
          nombre: string;
          orden?: number;
          slug: string;
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          color?: string;
          convocatoria_abierta?: boolean;
          convocatoria_cierre?: string | null;
          convocatoria_texto?: string | null;
          creado_en?: string;
          descripcion?: string;
          descripcion_larga?: string | null;
          estado?: Database['public']['Enums']['estado_contenido'];
          icono?: string;
          id?: string;
          imagen?: Json | null;
          lider_foto?: Json | null;
          lider_nombre?: string | null;
          nombre?: string;
          orden?: number;
          slug?: string;
        };
        Relationships: [];
      };
      postulaciones: {
        Row: {
          carrera: string;
          ciclo: string;
          codigo: string;
          correo: string;
          creado_en: string;
          id: string;
          motivo: string;
          nombre: string;
          pilar: string;
          revisada: boolean;
          whatsapp: string;
        };
        ComputedFields: never;
        Insert: {
          carrera: string;
          ciclo: string;
          codigo: string;
          correo: string;
          creado_en?: string;
          id?: string;
          motivo: string;
          nombre: string;
          pilar: string;
          revisada?: boolean;
          whatsapp: string;
        };
        Update: {
          carrera?: string;
          ciclo?: string;
          codigo?: string;
          correo?: string;
          creado_en?: string;
          id?: string;
          motivo?: string;
          nombre?: string;
          pilar?: string;
          revisada?: boolean;
          whatsapp?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'postulaciones_pilar_fkey';
            columns: ['pilar'];
            isOneToOne: false;
            referencedRelation: 'pilares';
            referencedColumns: ['slug'];
          },
        ];
      };
      preguntas: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          creado_en: string;
          estado: Database['public']['Enums']['estado_contenido'];
          id: string;
          orden: number;
          pregunta: string;
          respuesta: string;
          seccion: string;
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
          id?: string;
          orden?: number;
          pregunta: string;
          respuesta: string;
          seccion?: string;
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
          id?: string;
          orden?: number;
          pregunta?: string;
          respuesta?: string;
          seccion?: string;
        };
        Relationships: [];
      };
      testimonios: {
        Row: {
          actualizado_en: string;
          actualizado_por: string | null;
          carrera: string;
          cita: string;
          creado_en: string;
          estado: Database['public']['Enums']['estado_contenido'];
          foto: Json | null;
          id: string;
          nombre: string;
          orden: number;
          pilar: string | null;
        };
        ComputedFields: never;
        Insert: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          carrera: string;
          cita: string;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
          foto?: Json | null;
          id?: string;
          nombre: string;
          orden?: number;
          pilar?: string | null;
        };
        Update: {
          actualizado_en?: string;
          actualizado_por?: string | null;
          carrera?: string;
          cita?: string;
          creado_en?: string;
          estado?: Database['public']['Enums']['estado_contenido'];
          foto?: Json | null;
          id?: string;
          nombre?: string;
          orden?: number;
          pilar?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'testimonios_pilar_fkey';
            columns: ['pilar'];
            isOneToOne: false;
            referencedRelation: 'pilares';
            referencedColumns: ['slug'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      es_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      es_miembro: { Args: Record<PropertyKey, never>; Returns: boolean };
      rol_actual: {
        Args: Record<PropertyKey, never>;
        Returns: Database['public']['Enums']['rol_cms'];
      };
    };
    Enums: {
      estado_contenido: 'borrador' | 'publicado';
      rol_cms: 'admin' | 'editor';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      estado_contenido: ['borrador', 'publicado'],
      rol_cms: ['admin', 'editor'],
    },
  },
} as const;
