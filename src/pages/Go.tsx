import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { trackEvent } from '@/lib/analytics';
import { withMakerUtm } from '@/lib/utm';
import { useLanguage } from '@/contexts/LanguageContext';

// First-party outbound click redirect. Destinations come only from stored maker/product data.
const Go = () => {
  const { maker, product } = useParams<{ maker: string; product?: string }>();
  const [params] = useSearchParams();
  const { language } = useLanguage();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const source = (params.get('src') || 'direct').slice(0, 300);
      const campaign = params.get('c')?.slice(0, 100) || null;
      const { data: brand } = await supabase
        .from('brands_public')
        .select('id, name, slug, website, shop_url')
        .eq('slug', maker || '')
        .maybeSingle();
      if (!brand?.id) { if (!cancelled) setFailed(true); return; }

      let productRow: { id: string; name_en: string; affiliate_url: string | null } | null = null;
      if (product) {
        const { data } = await supabase
          .from('products')
          .select('id, name_en, affiliate_url')
          .eq('slug', product)
          .eq('brand_id', brand.id)
          .maybeSingle();
        productRow = data;
      }

      const raw = productRow?.affiliate_url || brand.shop_url || brand.website;
      const destination = withMakerUtm(raw, campaign || 'maker-page');
      if (!destination || !/^https?:\/\//i.test(destination)) { if (!cancelled) setFailed(true); return; }

      trackEvent({
        name: 'outbound_click',
        params: {
          maker_id: brand.id,
          maker_name: brand.name || '',
          ...(productRow ? { product_id: productRow.id, product_name: productRow.name_en } : {}),
          source_page: source,
          destination_url: destination,
        },
      });

      const record = supabase.from('outbound_clicks').insert({
        brand_id: brand.id,
        product_id: productRow?.id ?? null,
        source_page: source,
        campaign,
        destination_url: destination,
      });
      await Promise.race([record, new Promise((r) => setTimeout(r, 800))]);
      if (!cancelled) window.location.replace(destination);
    })();
    return () => { cancelled = true; };
  }, [maker, product, params]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center">
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      {failed ? (
        <>
          <p className="font-display text-xl">{language === 'de' ? 'Dieser Link ist nicht verfügbar.' : 'This link is not available.'}</p>
          <Link to={maker ? `/brands/${maker}` : '/makers'} className="text-primary underline">
            {language === 'de' ? 'Zur Macher-Seite' : 'Go to the maker page'}
          </Link>
        </>
      ) : (
        <>
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {language === 'de' ? 'Sie werden zum Shop des Machers weitergeleitet …' : 'Taking you to the maker’s shop…'}
          </p>
        </>
      )}
    </div>
  );
};

export default Go;
