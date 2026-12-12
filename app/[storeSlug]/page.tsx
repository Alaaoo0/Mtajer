import { templateRegistry } from '@/templates/registry';
import { db } from '@/lib/db';

export default async function StorePage({ params, searchParams }: { params: Promise<{ storeSlug: string }>, searchParams: Promise<{ q?: string, category?: string }> }) {
  const { storeSlug } = await params;
  const { q, category } = await searchParams;
  
  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { products: true, sections: true }
  });

  if (!storeData) return <div className="p-10 text-center">المتجر غير موجود</div>;
  if (!storeData.isActive) return <div className="p-10 text-center text-red-500">المتجر مجمد</div>;

  let filtered = storeData.products;
  if (q) filtered = filtered.filter(p => p.name.includes(q));
  if (category) filtered = filtered.filter(p => p.category === category);

  const SelectedTemplate = templateRegistry[storeData.templateId] || templateRegistry['classic'];
  return <SelectedTemplate storeData={{ ...storeData, products: filtered }} storeSlug={storeSlug} />;
}
