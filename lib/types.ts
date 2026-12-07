export type Product = {
  id: string; name: string; slug: string; category: string; description: string;
  grade: string | null; moq_kg: number; image_url: string | null;
  indicative_price: number | null; unit: string; featured: boolean; active: boolean;
};
export type PriceTier = { id: string; product_id: string; min_kg: number; max_kg: number | null; note: string | null };
