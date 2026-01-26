import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands } from '@/hooks/useBrands';
import { useProducts } from '@/hooks/useProducts';
import { useAnalyticsSummary } from '@/hooks/useAnalytics';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, Store, Eye, MousePointerClick, Plus, ExternalLink } from 'lucide-react';

export default function AdminDashboard() {
  const { t } = useLanguage();
  const { data: brands } = useBrands({ includeInactive: true });
  const { data: products } = useProducts();
  const { data: analytics } = useAnalyticsSummary(30);

  const stats = [
    {
      title: 'Total Brands',
      value: brands?.length ?? 0,
      icon: Store,
      color: 'text-primary',
    },
    {
      title: 'Total Products',
      value: products?.length ?? 0,
      icon: Package,
      color: 'text-accent',
    },
    {
      title: 'Page Views (30d)',
      value: analytics?.total_views ?? 0,
      icon: Eye,
      color: 'text-blue-500',
    },
    {
      title: 'Affiliate Clicks (30d)',
      value: analytics?.total_affiliate_clicks ?? 0,
      icon: MousePointerClick,
      color: 'text-green-500',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-semibold">{t('admin.dashboard')}</h1>
          <p className="text-muted-foreground mt-1">
            Welcome to your FromBayern admin dashboard
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{stat.value.toLocaleString()}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/admin/brands">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Plus className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium">Add New Brand</h3>
                      <p className="text-sm text-muted-foreground">Create a brand listing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/admin/products">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <Package className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium">Add New Product</h3>
                      <p className="text-sm text-muted-foreground">Add a product to a brand</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/admin/analytics">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-blue-500/10">
                      <Eye className="h-6 w-6 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="font-medium">View Analytics</h3>
                      <p className="text-sm text-muted-foreground">See detailed stats</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Brands */}
        {brands && brands.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recent Brands</h2>
              <Link to="/admin/brands">
                <Button variant="ghost" size="sm">
                  View All <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {brands.slice(0, 5).map((brand) => (
                    <div key={brand.id} className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        {brand.logo_url ? (
                          <img
                            src={brand.logo_url}
                            alt={brand.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Store className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium">{brand.name}</p>
                          <p className="text-sm text-muted-foreground">{brand.region}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        brand.subscription_tier === 'enterprise' 
                          ? 'bg-purple-100 text-purple-700'
                          : brand.subscription_tier === 'premium'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {brand.subscription_tier}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
