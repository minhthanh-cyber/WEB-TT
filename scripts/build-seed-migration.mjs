import fs from 'node:fs';
import path from 'node:path';

const LEGACY_IDS = new Set(['pura-80-ultra', 'xperia-1-vii']);
const rawText = fs.readFileSync(path.join(process.cwd(), 'data', 'products.json'), 'utf8').replace(/^\uFEFF/, '');
const raw = JSON.parse(rawText);
const products = Array.isArray(raw) ? raw : (Array.isArray(raw.products) ? raw.products : []);
if (!products.length) throw new Error('Khong tim thay mang san pham trong data/products.json');

const RESERVED = new Set([
  'id','name','brand','series','badge','image','highlights','variants','specs','colors',
  'rating','sold','priceSource','price_source','variantType','variant_type',
  'variantLabel','variant_label','releaseDate','release_date','meta',
  'isPublished','is_published','isLegacy','is_legacy','sortOrder','sort_order','hidden'
]);
const txt = (v) => (v == null ? 'NULL' : `'${String(v).replace(/\u0000/g, '').replace(/'/g, "''")}'`);
const jsb = (v, fb) => `'${JSON.stringify(v ?? fb).replace(/\u0000/g, '').replace(/'/g, "''")}'::jsonb`;
const rat = (v) => {
  if (v == null || String(v).trim() === '') return 'NULL';
  const n = Number(String(v).trim());
  return Number.isFinite(n) ? Math.max(0, Math.min(9.99, n)).toFixed(2) : 'NULL';
};

const seen = new Set();
let pub = 0, leg = 0;
const rows = products.map((p, i) => {
  const id = String(p.id ?? '').trim();
  if (!id || seen.has(id)) throw new Error(`ID thieu hoac trung: ${id || i}`);
  seen.add(id);
  const isLegacy = Boolean(
    p.hidden === true || p.isLegacy === true || p.is_legacy === true ||
    p.isPublished === false || p.is_published === false || LEGACY_IDS.has(id)
  );
  if (isLegacy) leg++; else pub++;
  const meta = (p.meta && typeof p.meta === 'object' && !Array.isArray(p.meta)) ? { ...p.meta } : {};
  for (const [k, v] of Object.entries(p)) if (!RESERVED.has(k) && v !== undefined) meta[k] = v;
  return `  (${[
    txt(id), txt(String(p.name ?? id).trim()), txt(String(p.brand ?? 'Khac').trim()),
    txt(p.series ?? null), txt(p.badge ?? null), txt(p.image ?? null),
    jsb(Array.isArray(p.highlights) ? p.highlights : [], []),
    jsb(Array.isArray(p.variants) ? p.variants : [], []),
    jsb((p.specs && typeof p.specs === 'object' && !Array.isArray(p.specs)) ? p.specs : {}, {}),
    jsb(Array.isArray(p.colors) ? p.colors : [], []),
    rat(p.rating), txt(p.sold ?? null),
    txt(p.priceSource ?? p.price_source ?? null),
    txt(p.variantType ?? p.variant_type ?? null),
    txt(p.variantLabel ?? p.variant_label ?? null),
    txt(p.releaseDate ?? p.release_date ?? null),
    jsb(meta, {}), isLegacy ? 'false' : 'true', isLegacy ? 'true' : 'false', String(i)
  ].join(', ')})`;
});

const sql = `GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.products, public.profiles, public.product_reviews, public.service_reviews TO service_role;
GRANT SELECT ON TABLE public.products, public.product_reviews, public.service_reviews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.products, public.product_reviews, public.service_reviews TO authenticated;
GRANT SELECT, UPDATE ON TABLE public.profiles TO authenticated;
GRANT SELECT ON public.public_profiles TO anon, authenticated;

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order
) VALUES
${rows.join(',\n')}
ON CONFLICT (id) DO UPDATE SET
  name=EXCLUDED.name, brand=EXCLUDED.brand, series=EXCLUDED.series, badge=EXCLUDED.badge,
  image=EXCLUDED.image, highlights=EXCLUDED.highlights, variants=EXCLUDED.variants,
  specs=EXCLUDED.specs, colors=EXCLUDED.colors, rating=EXCLUDED.rating, sold=EXCLUDED.sold,
  price_source=EXCLUDED.price_source, variant_type=EXCLUDED.variant_type,
  variant_label=EXCLUDED.variant_label, release_date=EXCLUDED.release_date,
  meta=EXCLUDED.meta, is_published=EXCLUDED.is_published, is_legacy=EXCLUDED.is_legacy,
  sort_order=EXCLUDED.sort_order;
`;
const out = path.join(process.cwd(), 'supabase', 'migrations', '20261221172000_seed_products_and_grants.sql');
fs.writeFileSync(out, sql, 'utf8');
console.log(`OK: ${products.length} (${pub} hien thi, ${leg} legacy) -> ${out}`);