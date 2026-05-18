export function transformFeed(row){
  return {
    item_id: row.item_id.trim(),
    sku_id: row.sku_id.trim(),
    product_name: row.product_name.trim(),
    brand_name: row.brand_name.trim(),
    category: row.category.trim(),
    current_price: Number(row.current_price)
  };
}