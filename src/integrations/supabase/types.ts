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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      analytics_events: {
        Row: {
          brand_id: string | null
          created_at: string | null
          event_type: string
          id: string
          product_id: string | null
          referrer: string | null
          session_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string | null
          event_type: string
          id?: string
          product_id?: string | null
          referrer?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          brand_id?: string | null
          created_at?: string | null
          event_type?: string
          id?: string
          product_id?: string | null
          referrer?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      article_brands: {
        Row: {
          article_id: string
          brand_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          brand_id: string
        }
        Update: {
          article_id?: string
          brand_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_brands_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "journal_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
        ]
      }
      article_destinations: {
        Row: {
          article_id: string
          destination_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          destination_id: string
        }
        Update: {
          article_id?: string
          destination_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_destinations_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "journal_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_destinations_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      article_products: {
        Row: {
          article_id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          product_id: string
        }
        Update: {
          article_id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_products_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "journal_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_categories: {
        Row: {
          brand_id: string
          category_id: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          category_id: string
        }
        Update: {
          brand_id?: string
          category_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_categories_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_categories_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          admin_region: string | null
          availability: string[]
          badges: string[]
          cover_image_url: string | null
          created_at: string | null
          description_de: string | null
          description_en: string | null
          destination_id: string | null
          editorial_selected: boolean
          editorial_status: string
          featured_rank: number | null
          has_webshop: boolean
          id: string
          instagram_url: string | null
          is_active: boolean | null
          is_editors_pick: boolean
          is_featured: boolean | null
          logo_url: string | null
          name: string
          origin_label: string | null
          origin_note: string | null
          partner_plan: string
          region: string | null
          region_key: string | null
          shop_url: string | null
          slug: string
          story_de: string | null
          story_en: string | null
          subscription_expires_at: string | null
          subscription_tier: string | null
          town: string | null
          updated_at: string | null
          website: string | null
          why_selected_de: string | null
          why_selected_en: string | null
        }
        ComputedFields: never
        Insert: {
          admin_region?: string | null
          availability?: string[]
          badges?: string[]
          cover_image_url?: string | null
          created_at?: string | null
          description_de?: string | null
          description_en?: string | null
          destination_id?: string | null
          editorial_selected?: boolean
          editorial_status?: string
          featured_rank?: number | null
          has_webshop?: boolean
          id?: string
          instagram_url?: string | null
          is_active?: boolean | null
          is_editors_pick?: boolean
          is_featured?: boolean | null
          logo_url?: string | null
          name: string
          origin_label?: string | null
          origin_note?: string | null
          partner_plan?: string
          region?: string | null
          region_key?: string | null
          shop_url?: string | null
          slug: string
          story_de?: string | null
          story_en?: string | null
          subscription_expires_at?: string | null
          subscription_tier?: string | null
          town?: string | null
          updated_at?: string | null
          website?: string | null
          why_selected_de?: string | null
          why_selected_en?: string | null
        }
        Update: {
          admin_region?: string | null
          availability?: string[]
          badges?: string[]
          cover_image_url?: string | null
          created_at?: string | null
          description_de?: string | null
          description_en?: string | null
          destination_id?: string | null
          editorial_selected?: boolean
          editorial_status?: string
          featured_rank?: number | null
          has_webshop?: boolean
          id?: string
          instagram_url?: string | null
          is_active?: boolean | null
          is_editors_pick?: boolean
          is_featured?: boolean | null
          logo_url?: string | null
          name?: string
          origin_label?: string | null
          origin_note?: string | null
          partner_plan?: string
          region?: string | null
          region_key?: string | null
          shop_url?: string | null
          slug?: string
          story_de?: string | null
          story_en?: string | null
          subscription_expires_at?: string | null
          subscription_tier?: string | null
          town?: string | null
          updated_at?: string | null
          website?: string | null
          why_selected_de?: string | null
          why_selected_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brands_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      business_enquiries: {
        Row: {
          budget: string | null
          company: string | null
          contact_name: string
          created_at: string
          desired_date: string | null
          email: string
          id: string
          interest: string | null
          language: string
          maker_interest: string | null
          message: string | null
          phone: string | null
          quantity: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          budget?: string | null
          company?: string | null
          contact_name: string
          created_at?: string
          desired_date?: string | null
          email: string
          id?: string
          interest?: string | null
          language?: string
          maker_interest?: string | null
          message?: string | null
          phone?: string | null
          quantity?: string | null
          website?: string | null
        }
        Update: {
          budget?: string | null
          company?: string | null
          contact_name?: string
          created_at?: string
          desired_date?: string | null
          email?: string
          id?: string
          interest?: string | null
          language?: string
          maker_interest?: string | null
          message?: string | null
          phone?: string | null
          quantity?: string | null
          website?: string | null
        }
        Relationships: []
      }
      business_gift_enquiries: {
        Row: {
          budget_per_person: string | null
          company: string | null
          confirmed_price: string | null
          contact_name: string
          created_at: string
          custom_branding: boolean
          delivery_date: string | null
          delivery_location: string | null
          delivery_preference: string | null
          email: string
          gift_concept: string | null
          id: string
          internal_notes: string | null
          language: string
          message: string | null
          occasion: string | null
          personalisation: string[]
          phone: string | null
          recipients: number | null
          source: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget_per_person?: string | null
          company?: string | null
          confirmed_price?: string | null
          contact_name: string
          created_at?: string
          custom_branding?: boolean
          delivery_date?: string | null
          delivery_location?: string | null
          delivery_preference?: string | null
          email: string
          gift_concept?: string | null
          id?: string
          internal_notes?: string | null
          language?: string
          message?: string | null
          occasion?: string | null
          personalisation?: string[]
          phone?: string | null
          recipients?: number | null
          source?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          budget_per_person?: string | null
          company?: string | null
          confirmed_price?: string | null
          contact_name?: string
          created_at?: string
          custom_branding?: boolean
          delivery_date?: string | null
          delivery_location?: string | null
          delivery_preference?: string | null
          email?: string
          gift_concept?: string | null
          id?: string
          internal_notes?: string | null
          language?: string
          message?: string | null
          occasion?: string | null
          personalisation?: string[]
          phone?: string | null
          recipients?: number | null
          source?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string | null
          icon: string | null
          id: string
          image_url: string | null
          name_de: string
          name_en: string
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name_de: string
          name_en: string
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name_de?: string
          name_en?: string
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      collection_products: {
        Row: {
          collection_id: string
          product_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          product_id: string
          sort_order?: number
        }
        Update: {
          collection_id?: string
          product_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "collection_products_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collection_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      collections: {
        Row: {
          created_at: string
          description_de: string | null
          description_en: string | null
          hero_image_url: string | null
          id: string
          intro_de: string | null
          intro_en: string | null
          is_active: boolean
          is_featured: boolean
          name_de: string
          name_en: string
          rule: NonNullable<Json>
          seo_description_de: string | null
          seo_description_en: string | null
          seo_title_de: string | null
          seo_title_en: string | null
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_de?: string | null
          description_en?: string | null
          hero_image_url?: string | null
          id?: string
          intro_de?: string | null
          intro_en?: string | null
          is_active?: boolean
          is_featured?: boolean
          name_de: string
          name_en: string
          rule?: NonNullable<Json>
          seo_description_de?: string | null
          seo_description_en?: string | null
          seo_title_de?: string | null
          seo_title_en?: string | null
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description_de?: string | null
          description_en?: string | null
          hero_image_url?: string | null
          id?: string
          intro_de?: string | null
          intro_en?: string | null
          is_active?: boolean
          is_featured?: boolean
          name_de?: string
          name_en?: string
          rule?: NonNullable<Json>
          seo_description_de?: string | null
          seo_description_en?: string | null
          seo_title_de?: string | null
          seo_title_en?: string | null
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      content_views: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          id: string
          source_page: string | null
        }
        ComputedFields: never
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          source_page?: string | null
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
          source_page?: string | null
        }
        Relationships: []
      }
      destination_categories: {
        Row: {
          created_at: string | null
          description_de: string | null
          description_en: string | null
          icon: string | null
          id: string
          image_url: string | null
          name_de: string
          name_en: string
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description_de?: string | null
          description_en?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name_de: string
          name_en: string
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description_de?: string | null
          description_en?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name_de?: string
          name_en?: string
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      destinations: {
        Row: {
          category_id: string | null
          content_de: string | null
          content_en: string | null
          created_at: string | null
          highlights_de: string[] | null
          highlights_en: string[] | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_published: boolean | null
          latitude: number | null
          longitude: number | null
          name_de: string
          name_en: string
          population: number | null
          region: string | null
          region_key: string | null
          slug: string
          sort_order: number | null
          teaser_de: string | null
          teaser_en: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          content_de?: string | null
          content_en?: string | null
          created_at?: string | null
          highlights_de?: string[] | null
          highlights_en?: string[] | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          latitude?: number | null
          longitude?: number | null
          name_de: string
          name_en: string
          population?: number | null
          region?: string | null
          region_key?: string | null
          slug: string
          sort_order?: number | null
          teaser_de?: string | null
          teaser_en?: string | null
          updated_at?: string | null
        }
        Update: {
          category_id?: string | null
          content_de?: string | null
          content_en?: string | null
          created_at?: string | null
          highlights_de?: string[] | null
          highlights_en?: string[] | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          latitude?: number | null
          longitude?: number | null
          name_de?: string
          name_en?: string
          population?: number | null
          region?: string | null
          region_key?: string | null
          slug?: string
          sort_order?: number | null
          teaser_de?: string | null
          teaser_en?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "destinations_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "destination_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      featured_placements: {
        Row: {
          brand_id: string | null
          created_at: string | null
          end_date: string
          id: string
          is_active: boolean | null
          placement_type: string
          product_id: string | null
          sort_order: number | null
          start_date: string
          title_de: string | null
          title_en: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string | null
          end_date: string
          id?: string
          is_active?: boolean | null
          placement_type: string
          product_id?: string | null
          sort_order?: number | null
          start_date: string
          title_de?: string | null
          title_en?: string | null
        }
        Update: {
          brand_id?: string | null
          created_at?: string | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          placement_type?: string
          product_id?: string | null
          sort_order?: number | null
          start_date?: string
          title_de?: string | null
          title_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "featured_placements_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "featured_placements_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "featured_placements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_articles: {
        Row: {
          author: string | null
          category_id: string | null
          content_de: string
          content_en: string
          created_at: string
          excerpt_de: string | null
          excerpt_en: string | null
          id: string
          image_url: string | null
          is_partner_feature: boolean
          is_published: boolean | null
          published_at: string | null
          seo_description_de: string | null
          seo_description_en: string | null
          seo_title_de: string | null
          seo_title_en: string | null
          series_slug: string | null
          slug: string
          slug_de: string | null
          slug_en: string | null
          title_de: string
          title_en: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          category_id?: string | null
          content_de: string
          content_en: string
          created_at?: string
          excerpt_de?: string | null
          excerpt_en?: string | null
          id?: string
          image_url?: string | null
          is_partner_feature?: boolean
          is_published?: boolean | null
          published_at?: string | null
          seo_description_de?: string | null
          seo_description_en?: string | null
          seo_title_de?: string | null
          seo_title_en?: string | null
          series_slug?: string | null
          slug: string
          slug_de?: string | null
          slug_en?: string | null
          title_de: string
          title_en: string
          updated_at?: string
        }
        Update: {
          author?: string | null
          category_id?: string | null
          content_de?: string
          content_en?: string
          created_at?: string
          excerpt_de?: string | null
          excerpt_en?: string | null
          id?: string
          image_url?: string | null
          is_partner_feature?: boolean
          is_published?: boolean | null
          published_at?: string | null
          seo_description_de?: string | null
          seo_description_en?: string | null
          seo_title_de?: string | null
          seo_title_en?: string | null
          series_slug?: string | null
          slug?: string
          slug_de?: string | null
          slug_en?: string | null
          title_de?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "journal_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_categories: {
        Row: {
          created_at: string
          description_de: string | null
          description_en: string | null
          icon: string | null
          id: string
          name_de: string
          name_en: string
          slug: string
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_de?: string | null
          description_en?: string | null
          icon?: string | null
          id?: string
          name_de: string
          name_en: string
          slug: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_de?: string | null
          description_en?: string | null
          icon?: string | null
          id?: string
          name_de?: string
          name_en?: string
          slug?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      maker_applications: {
        Row: {
          bavaria_connection: string | null
          category: string | null
          company: string
          contact_name: string
          created_at: string
          email: string
          handmade: string | null
          id: string
          independent: string | null
          language: string
          location: string | null
          made_where: string | null
          main_products: string | null
          opportunities: string[]
          phone: string | null
          price_range: string | null
          product_categories: string[]
          region: string | null
          shop_url: string | null
          website: string | null
          what_you_make: string | null
          why_fit: string | null
        }
        ComputedFields: never
        Insert: {
          bavaria_connection?: string | null
          category?: string | null
          company: string
          contact_name: string
          created_at?: string
          email: string
          handmade?: string | null
          id?: string
          independent?: string | null
          language?: string
          location?: string | null
          made_where?: string | null
          main_products?: string | null
          opportunities?: string[]
          phone?: string | null
          price_range?: string | null
          product_categories?: string[]
          region?: string | null
          shop_url?: string | null
          website?: string | null
          what_you_make?: string | null
          why_fit?: string | null
        }
        Update: {
          bavaria_connection?: string | null
          category?: string | null
          company?: string
          contact_name?: string
          created_at?: string
          email?: string
          handmade?: string | null
          id?: string
          independent?: string | null
          language?: string
          location?: string | null
          made_where?: string | null
          main_products?: string | null
          opportunities?: string[]
          phone?: string | null
          price_range?: string | null
          product_categories?: string[]
          region?: string | null
          shop_url?: string | null
          website?: string | null
          what_you_make?: string | null
          why_fit?: string | null
        }
        Relationships: []
      }
      maker_candidates: {
        Row: {
          application_id: string | null
          area_type: string | null
          bavarian_connection: string | null
          brand_id: string | null
          category: string | null
          contact_email: string | null
          craftsmanship_notes: string | null
          created_at: string
          exclusions: string[]
          founder_info: string | null
          id: string
          location: string | null
          municipality: string | null
          name: string
          opportunity_flags: string[]
          origin_label: string | null
          override_reason: string | null
          production_location: string | null
          products: string | null
          qc_checks: string[]
          quality_notes: string | null
          recommender_reason: string | null
          regierungsbezirk: string | null
          region_key: string | null
          score_authenticity: number | null
          score_commercial: number | null
          score_connection: number | null
          score_distinctiveness: number | null
          score_identity: number | null
          score_local: number | null
          score_quality: number | null
          score_sustainability: number | null
          shop_url: string | null
          short_description: string | null
          source: string
          source_urls: string[]
          status: string
          story_potential: string | null
          subcategory: string | null
          sustainability_notes: string | null
          updated_at: string
          verification_notes: string | null
          website: string | null
          why_selected: string | null
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          area_type?: string | null
          bavarian_connection?: string | null
          brand_id?: string | null
          category?: string | null
          contact_email?: string | null
          craftsmanship_notes?: string | null
          created_at?: string
          exclusions?: string[]
          founder_info?: string | null
          id?: string
          location?: string | null
          municipality?: string | null
          name: string
          opportunity_flags?: string[]
          origin_label?: string | null
          override_reason?: string | null
          production_location?: string | null
          products?: string | null
          qc_checks?: string[]
          quality_notes?: string | null
          recommender_reason?: string | null
          regierungsbezirk?: string | null
          region_key?: string | null
          score_authenticity?: number | null
          score_commercial?: number | null
          score_connection?: number | null
          score_distinctiveness?: number | null
          score_identity?: number | null
          score_local?: number | null
          score_quality?: number | null
          score_sustainability?: number | null
          shop_url?: string | null
          short_description?: string | null
          source?: string
          source_urls?: string[]
          status?: string
          story_potential?: string | null
          subcategory?: string | null
          sustainability_notes?: string | null
          updated_at?: string
          verification_notes?: string | null
          website?: string | null
          why_selected?: string | null
        }
        Update: {
          application_id?: string | null
          area_type?: string | null
          bavarian_connection?: string | null
          brand_id?: string | null
          category?: string | null
          contact_email?: string | null
          craftsmanship_notes?: string | null
          created_at?: string
          exclusions?: string[]
          founder_info?: string | null
          id?: string
          location?: string | null
          municipality?: string | null
          name?: string
          opportunity_flags?: string[]
          origin_label?: string | null
          override_reason?: string | null
          production_location?: string | null
          products?: string | null
          qc_checks?: string[]
          quality_notes?: string | null
          recommender_reason?: string | null
          regierungsbezirk?: string | null
          region_key?: string | null
          score_authenticity?: number | null
          score_commercial?: number | null
          score_connection?: number | null
          score_distinctiveness?: number | null
          score_identity?: number | null
          score_local?: number | null
          score_quality?: number | null
          score_sustainability?: number | null
          shop_url?: string | null
          short_description?: string | null
          source?: string
          source_urls?: string[]
          status?: string
          story_potential?: string | null
          subcategory?: string | null
          sustainability_notes?: string | null
          updated_at?: string
          verification_notes?: string | null
          website?: string | null
          why_selected?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maker_candidates_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "maker_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maker_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maker_candidates_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
        ]
      }
      outbound_clicks: {
        Row: {
          brand_id: string | null
          campaign: string | null
          created_at: string
          destination_url: string
          id: string
          product_id: string | null
          source_page: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          campaign?: string | null
          created_at?: string
          destination_url: string
          id?: string
          product_id?: string | null
          source_page?: string | null
        }
        Update: {
          brand_id?: string | null
          campaign?: string | null
          created_at?: string
          destination_url?: string
          id?: string
          product_id?: string | null
          source_page?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "outbound_clicks_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outbound_clicks_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outbound_clicks_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          affiliate_url: string | null
          badges: string[]
          brand_id: string | null
          category_id: string | null
          commercial_disclosure: string
          created_at: string | null
          currency: string | null
          description_de: string | null
          description_en: string | null
          destination_id: string | null
          gift_eligible: boolean
          id: string
          image_url: string | null
          is_active: boolean | null
          is_editors_pick: boolean
          is_featured: boolean | null
          link_status: string
          name_de: string
          name_en: string
          origin_label: string | null
          price: number
          region: string | null
          short_description_de: string | null
          short_description_en: string | null
          slug: string
          subcategory: string | null
          tags: string[]
          town: string | null
          updated_at: string | null
          why_we_like_de: string | null
          why_we_like_en: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_url?: string | null
          badges?: string[]
          brand_id?: string | null
          category_id?: string | null
          commercial_disclosure?: string
          created_at?: string | null
          currency?: string | null
          description_de?: string | null
          description_en?: string | null
          destination_id?: string | null
          gift_eligible?: boolean
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_editors_pick?: boolean
          is_featured?: boolean | null
          link_status?: string
          name_de: string
          name_en: string
          origin_label?: string | null
          price: number
          region?: string | null
          short_description_de?: string | null
          short_description_en?: string | null
          slug: string
          subcategory?: string | null
          tags?: string[]
          town?: string | null
          updated_at?: string | null
          why_we_like_de?: string | null
          why_we_like_en?: string | null
        }
        Update: {
          affiliate_url?: string | null
          badges?: string[]
          brand_id?: string | null
          category_id?: string | null
          commercial_disclosure?: string
          created_at?: string | null
          currency?: string | null
          description_de?: string | null
          description_en?: string | null
          destination_id?: string | null
          gift_eligible?: boolean
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_editors_pick?: boolean
          is_featured?: boolean | null
          link_status?: string
          name_de?: string
          name_en?: string
          origin_label?: string | null
          price?: number
          region?: string | null
          short_description_de?: string | null
          short_description_en?: string | null
          slug?: string
          subcategory?: string | null
          tags?: string[]
          town?: string | null
          updated_at?: string | null
          why_we_like_de?: string | null
          why_we_like_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          brand_id: string | null
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          brand_id?: string | null
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands_public"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      brands_public: {
        Row: {
          admin_region: string | null
          availability: string[] | null
          badges: string[] | null
          cover_image_url: string | null
          created_at: string | null
          description_de: string | null
          description_en: string | null
          destination_id: string | null
          editorial_selected: boolean | null
          featured_rank: number | null
          has_webshop: boolean | null
          id: string | null
          instagram_url: string | null
          is_active: boolean | null
          is_editors_pick: boolean | null
          is_featured: boolean | null
          logo_url: string | null
          name: string | null
          origin_label: string | null
          partner_plan: string | null
          region: string | null
          region_key: string | null
          shop_url: string | null
          slug: string | null
          story_de: string | null
          story_en: string | null
          subscription_tier: string | null
          town: string | null
          updated_at: string | null
          website: string | null
          why_selected_de: string | null
          why_selected_en: string | null
        }
        ComputedFields: never
        Insert: {
          admin_region?: string | null
          availability?: string[] | null
          badges?: string[] | null
          cover_image_url?: string | null
          created_at?: string | null
          description_de?: string | null
          description_en?: string | null
          destination_id?: string | null
          editorial_selected?: boolean | null
          featured_rank?: number | null
          has_webshop?: boolean | null
          id?: string | null
          instagram_url?: string | null
          is_active?: boolean | null
          is_editors_pick?: boolean | null
          is_featured?: boolean | null
          logo_url?: string | null
          name?: string | null
          origin_label?: never
          partner_plan?: string | null
          region?: string | null
          region_key?: string | null
          shop_url?: string | null
          slug?: string | null
          story_de?: string | null
          story_en?: string | null
          subscription_tier?: string | null
          town?: string | null
          updated_at?: string | null
          website?: string | null
          why_selected_de?: never
          why_selected_en?: never
        }
        Update: {
          admin_region?: string | null
          availability?: string[] | null
          badges?: string[] | null
          cover_image_url?: string | null
          created_at?: string | null
          description_de?: string | null
          description_en?: string | null
          destination_id?: string | null
          editorial_selected?: boolean | null
          featured_rank?: number | null
          has_webshop?: boolean | null
          id?: string | null
          instagram_url?: string | null
          is_active?: boolean | null
          is_editors_pick?: boolean | null
          is_featured?: boolean | null
          logo_url?: string | null
          name?: string | null
          origin_label?: never
          partner_plan?: string | null
          region?: string | null
          region_key?: string | null
          shop_url?: string | null
          slug?: string | null
          story_de?: string | null
          story_en?: string | null
          subscription_tier?: string | null
          town?: string | null
          updated_at?: string | null
          website?: string | null
          why_selected_de?: never
          why_selected_en?: never
        }
        Relationships: [
          {
            foreignKeyName: "brands_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_brand_manager: {
        Args: { _brand_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "brand_manager" | "viewer"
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
      app_role: ["admin", "brand_manager", "viewer"],
    },
  },
} as const
