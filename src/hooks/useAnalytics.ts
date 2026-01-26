import { useMutation, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

type EventType = 'view' | 'click' | 'affiliate_click';

interface TrackEventParams {
  eventType: EventType;
  brandId?: string;
  productId?: string;
}

// Generate or retrieve session ID
function getSessionId(): string {
  const key = 'frombayern_session_id';
  let sessionId = sessionStorage.getItem(key);
  
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(key, sessionId);
  }
  
  return sessionId;
}

export function useTrackEvent() {
  return useMutation({
    mutationFn: async ({ eventType, brandId, productId }: TrackEventParams) => {
      // Require at least one of brandId or productId
      if (!brandId && !productId) {
        throw new Error('Either brandId or productId is required');
      }

      const { error } = await supabase
        .from('analytics_events')
        .insert({
          event_type: eventType,
          brand_id: brandId || null,
          product_id: productId || null,
          referrer: document.referrer || null,
          user_agent: navigator.userAgent || null,
          session_id: getSessionId(),
        });

      if (error) throw error;
    },
  });
}

// Hook for tracking page views
export function usePageView(brandId?: string, productId?: string) {
  const trackEvent = useTrackEvent();

  return () => {
    if (brandId || productId) {
      trackEvent.mutate({ eventType: 'view', brandId, productId });
    }
  };
}

// Hook for tracking affiliate clicks
export function useTrackAffiliateClick() {
  const trackEvent = useTrackEvent();

  return (brandId?: string, productId?: string) => {
    if (brandId || productId) {
      trackEvent.mutate({ eventType: 'affiliate_click', brandId, productId });
    }
  };
}

// Analytics dashboard queries (admin only)
interface AnalyticsSummary {
  total_views: number;
  total_clicks: number;
  total_affiliate_clicks: number;
}

interface BrandAnalytics {
  brand_id: string;
  brand_name: string;
  views: number;
  clicks: number;
  affiliate_clicks: number;
}

export function useAnalyticsSummary(days = 30) {
  return useQuery({
    queryKey: ['analytics-summary', days],
    queryFn: async () => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const { data, error } = await supabase
        .from('analytics_events')
        .select('event_type')
        .gte('created_at', startDate.toISOString());

      if (error) throw error;

      const summary: AnalyticsSummary = {
        total_views: 0,
        total_clicks: 0,
        total_affiliate_clicks: 0,
      };

      data?.forEach(event => {
        switch (event.event_type) {
          case 'view':
            summary.total_views++;
            break;
          case 'click':
            summary.total_clicks++;
            break;
          case 'affiliate_click':
            summary.total_affiliate_clicks++;
            break;
        }
      });

      return summary;
    },
  });
}

export function useBrandAnalytics(days = 30) {
  return useQuery({
    queryKey: ['brand-analytics', days],
    queryFn: async () => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const { data: events, error: eventsError } = await supabase
        .from('analytics_events')
        .select('event_type, brand_id')
        .not('brand_id', 'is', null)
        .gte('created_at', startDate.toISOString());

      if (eventsError) throw eventsError;

      const { data: brands, error: brandsError } = await supabase
        .from('brands')
        .select('id, name');

      if (brandsError) throw brandsError;

      const brandMap = new Map(brands?.map(b => [b.id, b.name]) || []);
      const analyticsMap = new Map<string, BrandAnalytics>();

      events?.forEach(event => {
        if (!event.brand_id) return;

        if (!analyticsMap.has(event.brand_id)) {
          analyticsMap.set(event.brand_id, {
            brand_id: event.brand_id,
            brand_name: brandMap.get(event.brand_id) || 'Unknown',
            views: 0,
            clicks: 0,
            affiliate_clicks: 0,
          });
        }

        const analytics = analyticsMap.get(event.brand_id)!;
        switch (event.event_type) {
          case 'view':
            analytics.views++;
            break;
          case 'click':
            analytics.clicks++;
            break;
          case 'affiliate_click':
            analytics.affiliate_clicks++;
            break;
        }
      });

      return Array.from(analyticsMap.values())
        .sort((a, b) => b.views - a.views);
    },
  });
}
