import { publicFn } from 'zitejs/start';
import { zite } from 'zitejs/db';

export const listMenu = publicFn({ method: 'GET', description: 'Available menu products shown on the public home page' })
  .handler(async () => {
    const { records } = await zite.products.findAll({ filters: { available: true }, sort: [{ field: 'name', direction: 'asc' }], limit: 60 });
    return records.map(r => ({
      id: r.id, name: r.name ?? '', category: r.category ?? '', description: r.description ?? '',
      price: r.price ?? null, priceUnit: r.priceUnit ?? '', imageUrl: r.image?.[0]?.url ?? null,
    }));
  });
