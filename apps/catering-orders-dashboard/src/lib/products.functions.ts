import { z } from 'zod';
import { signedInFn, ZiteError } from 'zitejs/start';
import { zite } from 'zitejs/db';

export const CATEGORIES = ['Appetizers', 'Main courses', 'Grills', 'Salads', 'Desserts', 'Event cake', 'Drinks & juices'];
export const UNITS = ['Per person', 'Per item', 'Per tray'];

export type Product = {
  id: string; name: string; category: string; description: string; price: number | null;
  priceUnit: string; imageUrl: string | null; available: boolean;
};

const productInput = z.object({
  name: z.string().trim().min(1).max(200),
  category: z.string().max(50),
  description: z.string().max(2000),
  price: z.number().min(0).nullable(),
  priceUnit: z.string().max(50),
  imageUrl: z.url().nullable(),
  available: z.boolean(),
});

const toRecord = (d: z.infer<typeof productInput>) => ({
  name: d.name, category: d.category || undefined, description: d.description,
  price: d.price ?? undefined, priceUnit: d.priceUnit || undefined, available: d.available,
  image: d.imageUrl ? [{ url: d.imageUrl, filename: 'product.jpg' }] : [],
});

export const listProducts = signedInFn({ method: 'GET', description: 'Lists all catering products' })
  .handler(async (): Promise<Product[]> => {
    const { records } = await zite.products.findAll({ sort: [{ field: 'name', direction: 'asc' }], limit: 2000 });
    return records.map(r => ({
      id: r.id, name: r.name ?? '', category: r.category ?? '', description: r.description ?? '',
      price: r.price ?? null, priceUnit: r.priceUnit ?? '', imageUrl: r.image?.[0]?.url ?? null, available: Boolean(r.available),
    }));
  });

export const createProduct = signedInFn({ method: 'POST', description: 'Adds a catering product' })
  .validator(productInput)
  .handler(async ({ data }) => {
    await zite.products.create({ record: toRecord(data) } as never);
  });

export const updateProduct = signedInFn({ method: 'POST', description: 'Edits a catering product' })
  .validator(productInput.extend({ id: z.string() }))
  .handler(async ({ data }) => {
    const existing = await zite.products.findOne({ id: data.id });
    if (!existing) throw new ZiteError('NOT_FOUND', 'Product not found');
    const record = toRecord(data);
    // Keep the stored attachment object when the image didn't change.
    const keepImage = existing.image?.[0]?.url === data.imageUrl;
    await zite.products.update({ id: data.id, record: keepImage ? { ...record, image: existing.image } : record } as never);
  });

export const setProductAvailable = signedInFn({ method: 'POST', description: 'Turns a product on or off the menu' })
  .validator(z.object({ id: z.string(), available: z.boolean() }))
  .handler(async ({ data }) => {
    await zite.products.update({ id: data.id, record: { available: data.available } });
  });

export const deleteProduct = signedInFn({ method: 'POST', description: 'Deletes a catering product' })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    await zite.products.delete({ id: data.id });
  });
