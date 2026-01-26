import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateProduct, useUpdateProduct, type Product } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { type Brand } from '@/hooks/useBrands';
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

const productSchema = z.object({
  name_en: z.string().min(1, 'English name is required'),
  name_de: z.string().min(1, 'German name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  description_en: z.string().optional(),
  description_de: z.string().optional(),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  currency: z.string().default('EUR'),
  image_url: z.string().url().optional().or(z.literal('')),
  category_id: z.string().optional(),
  brand_id: z.string().min(1, 'Brand is required'),
  region: z.string().optional(),
  affiliate_url: z.string().url().optional().or(z.literal('')),
  is_featured: z.boolean(),
  is_active: z.boolean(),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
  product?: Product | null;
  brands: Brand[];
  onSuccess: () => void;
  onCancel: () => void;
}

export function ProductForm({ product, brands, onSuccess, onCancel }: ProductFormProps) {
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const { data: categories } = useCategories();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name_en: product?.name_en ?? '',
      name_de: product?.name_de ?? '',
      slug: product?.slug ?? '',
      description_en: product?.description_en ?? '',
      description_de: product?.description_de ?? '',
      price: product?.price ?? 0,
      currency: product?.currency ?? 'EUR',
      image_url: product?.image_url ?? '',
      category_id: product?.category_id ?? '',
      brand_id: product?.brand_id ?? '',
      region: product?.region ?? '',
      affiliate_url: product?.affiliate_url ?? '',
      is_featured: product?.is_featured ?? false,
      is_active: product?.is_active ?? true,
    },
  });

  const onSubmit = async (data: ProductFormData) => {
    try {
      const productData = {
        name_en: data.name_en,
        name_de: data.name_de,
        slug: data.slug,
        price: data.price,
        currency: data.currency,
        brand_id: data.brand_id,
        is_featured: data.is_featured,
        is_active: data.is_active,
        image_url: data.image_url || null,
        description_en: data.description_en || null,
        description_de: data.description_de || null,
        category_id: data.category_id || null,
        region: data.region || null,
        affiliate_url: data.affiliate_url || null,
      };

      if (product) {
        await updateProduct.mutateAsync({ id: product.id, ...productData });
        toast({
          title: 'Product updated',
          description: `${data.name_en} has been updated successfully.`,
        });
      } else {
        await createProduct.mutateAsync(productData);
        toast({
          title: 'Product created',
          description: `${data.name_en} has been added successfully.`,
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

  // Auto-generate slug from English name
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('name_en').onChange(e);
    if (!product) {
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
          <Label htmlFor="name_en">Name (English) *</Label>
          <Input
            id="name_en"
            {...register('name_en')}
            onChange={handleNameChange}
            placeholder="Product Name"
          />
          {errors.name_en && (
            <p className="text-sm text-destructive">{errors.name_en.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="name_de">Name (German) *</Label>
          <Input
            id="name_de"
            {...register('name_de')}
            placeholder="Produktname"
          />
          {errors.name_de && (
            <p className="text-sm text-destructive">{errors.name_de.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input
            id="slug"
            {...register('slug')}
            placeholder="product-name"
          />
          {errors.slug && (
            <p className="text-sm text-destructive">{errors.slug.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="brand_id">Brand *</Label>
          <Select
            value={watch('brand_id')}
            onValueChange={(value) => setValue('brand_id', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select brand" />
            </SelectTrigger>
            <SelectContent>
              {brands.map((brand) => (
                <SelectItem key={brand.id} value={brand.id}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.brand_id && (
            <p className="text-sm text-destructive">{errors.brand_id.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price">Price (EUR) *</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            {...register('price', { valueAsNumber: true })}
            placeholder="29.99"
          />
          {errors.price && (
            <p className="text-sm text-destructive">{errors.price.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category_id">Category</Label>
          <Select
            value={watch('category_id') || ''}
            onValueChange={(value) => setValue('category_id', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name_en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description_en">Description (English)</Label>
        <Textarea
          id="description_en"
          {...register('description_en')}
          placeholder="Product description..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description_de">Description (German)</Label>
        <Textarea
          id="description_de"
          {...register('description_de')}
          placeholder="Produktbeschreibung..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="image_url">Image URL</Label>
          <Input
            id="image_url"
            {...register('image_url')}
            placeholder="https://..."
          />
          {errors.image_url && (
            <p className="text-sm text-destructive">{errors.image_url.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="affiliate_url">Affiliate URL</Label>
          <Input
            id="affiliate_url"
            {...register('affiliate_url')}
            placeholder="https://..."
          />
          {errors.affiliate_url && (
            <p className="text-sm text-destructive">{errors.affiliate_url.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="region">Region</Label>
        <Input
          id="region"
          {...register('region')}
          placeholder="e.g., Munich, Upper Bavaria"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="is_featured">Featured</Label>
          <div className="flex items-center gap-2 pt-2">
            <Switch
              id="is_featured"
              checked={watch('is_featured')}
              onCheckedChange={(checked) => setValue('is_featured', checked)}
            />
            <span className="text-sm text-muted-foreground">
              {watch('is_featured') ? 'Featured' : 'Not featured'}
            </span>
          </div>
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
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
}
