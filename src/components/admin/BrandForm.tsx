import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateBrand, useUpdateBrand, type Brand } from '@/hooks/useBrands';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const brandSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  description_en: z.string().optional(),
  description_de: z.string().optional(),
  story_en: z.string().optional(),
  story_de: z.string().optional(),
  logo_url: z.string().url().optional().or(z.literal('')),
  cover_image_url: z.string().url().optional().or(z.literal('')),
  region: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  instagram_url: z.string().url().optional().or(z.literal('')),
  subscription_tier: z.enum(['free', 'premium', 'enterprise']),
  is_active: z.boolean(),
  is_featured: z.boolean(),
});

type BrandFormData = z.infer<typeof brandSchema>;

interface BrandFormProps {
  brand?: Brand | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export function BrandForm({ brand, onSuccess, onCancel }: BrandFormProps) {
  const createBrand = useCreateBrand();
  const updateBrand = useUpdateBrand();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<BrandFormData>({
    resolver: zodResolver(brandSchema),
    defaultValues: {
      name: brand?.name ?? '',
      slug: brand?.slug ?? '',
      description_en: brand?.description_en ?? '',
      description_de: brand?.description_de ?? '',
      story_en: brand?.story_en ?? '',
      story_de: brand?.story_de ?? '',
      logo_url: brand?.logo_url ?? '',
      cover_image_url: brand?.cover_image_url ?? '',
      region: brand?.region ?? '',
      website: brand?.website ?? '',
      instagram_url: brand?.instagram_url ?? '',
      subscription_tier: brand?.subscription_tier ?? 'free',
      is_active: brand?.is_active ?? true,
      is_featured: brand?.is_featured ?? false,
    },
  });

  const onSubmit = async (data: BrandFormData) => {
    try {
      const brandData = {
        name: data.name,
        slug: data.slug,
        subscription_tier: data.subscription_tier,
        is_active: data.is_active,
        is_featured: data.is_featured,
        logo_url: data.logo_url || null,
        cover_image_url: data.cover_image_url || null,
        website: data.website || null,
        instagram_url: data.instagram_url || null,
        description_en: data.description_en || null,
        description_de: data.description_de || null,
        story_en: data.story_en || null,
        story_de: data.story_de || null,
        region: data.region || null,
        subscription_expires_at: null,
      };

      if (brand) {
        await updateBrand.mutateAsync({ id: brand.id, ...brandData });
        toast({
          title: 'Brand updated',
          description: `${data.name} has been updated successfully.`,
        });
      } else {
        await createBrand.mutateAsync(brandData);
        toast({
          title: 'Brand created',
          description: `${data.name} has been added successfully.`,
        });
      }
      onSuccess();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  // Auto-generate slug from name
  const name = watch('name');
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('name').onChange(e);
    if (!brand) {
      const slug = e.target.value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setValue('slug', slug);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            {...register('name')}
            onChange={handleNameChange}
            placeholder="Brand Name"
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input
            id="slug"
            {...register('slug')}
            placeholder="brand-name"
          />
          {errors.slug && (
            <p className="text-sm text-destructive">{errors.slug.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="region">Region</Label>
          <Input
            id="region"
            {...register('region')}
            placeholder="e.g., Munich, Upper Bavaria"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            {...register('website')}
            placeholder="https://example.com"
          />
          {errors.website && (
            <p className="text-sm text-destructive">{errors.website.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="instagram_url">Instagram URL</Label>
        <Input
          id="instagram_url"
          {...register('instagram_url')}
          placeholder="https://instagram.com/..."
        />
        {errors.instagram_url && (
          <p className="text-sm text-destructive">{errors.instagram_url.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description_en">Description (English)</Label>
        <Textarea
          id="description_en"
          {...register('description_en')}
          placeholder="Brief description of the brand..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description_de">Description (German)</Label>
        <Textarea
          id="description_de"
          {...register('description_de')}
          placeholder="Kurze Beschreibung der Marke..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="logo_url">Logo URL</Label>
          <Input
            id="logo_url"
            {...register('logo_url')}
            placeholder="https://..."
          />
          {errors.logo_url && (
            <p className="text-sm text-destructive">{errors.logo_url.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="cover_image_url">Cover Image URL</Label>
          <Input
            id="cover_image_url"
            {...register('cover_image_url')}
            placeholder="https://..."
          />
          {errors.cover_image_url && (
            <p className="text-sm text-destructive">{errors.cover_image_url.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="subscription_tier">Subscription Tier</Label>
          <Select
            value={watch('subscription_tier')}
            onValueChange={(value) => setValue('subscription_tier', value as any)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select tier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="is_active">Active Status</Label>
          <div className="flex items-center gap-2 pt-2">
            <Switch
              id="is_active"
              checked={watch('is_active')}
              onCheckedChange={(checked) => setValue('is_active', checked)}
            />
            <span className="text-sm text-muted-foreground">
              {watch('is_active') ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="is_featured">Featured</Label>
          <div className="flex items-center gap-2 pt-2">
            <Switch
              id="is_featured"
              checked={watch('is_featured')}
              onCheckedChange={(checked) => setValue('is_featured', checked)}
            />
            <span className="text-sm text-muted-foreground">
              {watch('is_featured') ? 'Featured' : 'Not Featured'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : brand ? 'Update Brand' : 'Create Brand'}
        </Button>
      </div>
    </form>
  );
}
