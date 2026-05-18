import { z } from 'zod';

export const csvRowSchema = z.object({
  item_id: z.string(),
  sku_id: z.string(),
  product_name: z.string(),
  brand_name: z.string(),
  category: z.string(),

  //csv values are strings it converts "500" to 500
  current_price: z.coerce.number(),
})