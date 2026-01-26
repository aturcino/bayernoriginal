import { useLanguage } from '@/contexts/LanguageContext';
import { useAnalyticsSummary, useBrandAnalytics } from '@/hooks/useAnalytics';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, MousePointerClick, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminAnalytics() {
  const { t } = useLanguage();
  const { data: summary, isLoading: summaryLoading } = useAnalyticsSummary(30);
  const { data: brandAnalytics, isLoading: brandLoading } = useBrandAnalytics(30);

  const chartData = brandAnalytics?.slice(0, 10).map(brand => ({
    name: brand.brand_name.length > 15 
      ? brand.brand_name.substring(0, 15) + '...' 
      : brand.brand_name,
    views: brand.views,
    clicks: brand.affiliate_clicks,
  })) || [];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-semibold">{t('admin.analytics')}</h1>
          <p className="text-muted-foreground mt-1">
            Track performance across brands and products (last 30 days)
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Page Views
              </CardTitle>
              <Eye className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="h-8 w-24 bg-muted animate-pulse rounded"></div>
              ) : (
                <div className="text-3xl font-semibold">
                  {summary?.total_views.toLocaleString() ?? 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Clicks
              </CardTitle>
              <MousePointerClick className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="h-8 w-24 bg-muted animate-pulse rounded"></div>
              ) : (
                <div className="text-3xl font-semibold">
                  {summary?.total_clicks.toLocaleString() ?? 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Affiliate Clicks
              </CardTitle>
              <ExternalLink className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="h-8 w-24 bg-muted animate-pulse rounded"></div>
              ) : (
                <>
                  <div className="text-3xl font-semibold">
                    {summary?.total_affiliate_clicks.toLocaleString() ?? 0}
                  </div>
                  {summary && summary.total_views > 0 && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {((summary.total_affiliate_clicks / summary.total_views) * 100).toFixed(1)}% conversion
                    </p>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Brand Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Top Brands by Views</CardTitle>
          </CardHeader>
          <CardContent>
            {brandLoading ? (
              <div className="h-80 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : chartData.length > 0 ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="name" 
                      angle={-45} 
                      textAnchor="end" 
                      height={80}
                      interval={0}
                      tick={{ fontSize: 12 }}
                      className="fill-muted-foreground"
                    />
                    <YAxis className="fill-muted-foreground" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="views" fill="hsl(var(--primary))" name="Views" />
                    <Bar dataKey="clicks" fill="hsl(var(--accent))" name="Affiliate Clicks" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-80 flex items-center justify-center text-muted-foreground">
                No analytics data available yet
              </div>
            )}
          </CardContent>
        </Card>

        {/* Brand Table */}
        {brandAnalytics && brandAnalytics.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Brand Performance Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Brand</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Views</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Clicks</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Affiliate Clicks</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Conversion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {brandAnalytics.map((brand) => (
                      <tr key={brand.brand_id} className="border-b last:border-0">
                        <td className="py-3 px-4 font-medium">{brand.brand_name}</td>
                        <td className="text-right py-3 px-4">{brand.views.toLocaleString()}</td>
                        <td className="text-right py-3 px-4">{brand.clicks.toLocaleString()}</td>
                        <td className="text-right py-3 px-4">{brand.affiliate_clicks.toLocaleString()}</td>
                        <td className="text-right py-3 px-4">
                          {brand.views > 0 
                            ? `${((brand.affiliate_clicks / brand.views) * 100).toFixed(1)}%`
                            : '0%'
                          }
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
