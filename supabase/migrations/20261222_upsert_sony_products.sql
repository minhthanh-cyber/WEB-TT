-- Migration tu dong cap nhat hang dien thoai Sony (20261222163546)
-- Project Supabase: iwzobythpyrpamrvvgle (bang public.products)
-- Luu y: Kiem tra lai cot can cap nhat truoc khi bam Run trong SQL Editor.

INSERT INTO public.products ("id", "name", "brand", "badge", "image", "highlights", "variants", "specs", "colors", "rating", "sold", "specsSource", "specsUpdatedAt", "canonicalKey", "canonicalSource", "releaseYear", "releaseDate", "isNew2026", "variantType", "variantLabel")
VALUES ('xperia-1-viii', 'Sony Xperia 1 VIII 5G 12GB 256GB', 'Sony', NULL, 'assets/images/phones/sony/sony-xperia-1-viii-black-05.webp', '[]'::jsonb, '[]'::jsonb, '{"battery":"5000 mAh"}'::jsonb, '[]'::jsonb, NULL, NULL, '[]'::jsonb, NULL, NULL, NULL, NULL, NULL, false, NULL, NULL)
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "brand" = EXCLUDED."brand",
  "badge" = EXCLUDED."badge",
  "image" = EXCLUDED."image",
  "highlights" = EXCLUDED."highlights",
  "variants" = EXCLUDED."variants",
  "specs" = EXCLUDED."specs",
  "colors" = EXCLUDED."colors",
  "rating" = EXCLUDED."rating",
  "sold" = EXCLUDED."sold",
  "specsSource" = EXCLUDED."specsSource",
  "specsUpdatedAt" = EXCLUDED."specsUpdatedAt",
  "canonicalKey" = EXCLUDED."canonicalKey",
  "canonicalSource" = EXCLUDED."canonicalSource",
  "releaseYear" = EXCLUDED."releaseYear",
  "releaseDate" = EXCLUDED."releaseDate",
  "isNew2026" = EXCLUDED."isNew2026",
  "variantType" = EXCLUDED."variantType",
  "variantLabel" = EXCLUDED."variantLabel";

INSERT INTO public.products ("id", "name", "brand", "badge", "image", "highlights", "variants", "specs", "colors", "rating", "sold", "specsSource", "specsUpdatedAt", "canonicalKey", "canonicalSource", "releaseYear", "releaseDate", "isNew2026", "variantType", "variantLabel")
VALUES ('xperia-10-viii', 'Sony Xperia 10 VIII 8GB 128GB', 'Sony', NULL, 'assets/images/phones/sony/dien-thoai-sony-xperia-10-viii-1.webp', '[]'::jsonb, '[]'::jsonb, '{"battery":"5.000 mAh"}'::jsonb, '[]'::jsonb, NULL, NULL, '[]'::jsonb, NULL, NULL, NULL, NULL, NULL, false, NULL, NULL)
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "brand" = EXCLUDED."brand",
  "badge" = EXCLUDED."badge",
  "image" = EXCLUDED."image",
  "highlights" = EXCLUDED."highlights",
  "variants" = EXCLUDED."variants",
  "specs" = EXCLUDED."specs",
  "colors" = EXCLUDED."colors",
  "rating" = EXCLUDED."rating",
  "sold" = EXCLUDED."sold",
  "specsSource" = EXCLUDED."specsSource",
  "specsUpdatedAt" = EXCLUDED."specsUpdatedAt",
  "canonicalKey" = EXCLUDED."canonicalKey",
  "canonicalSource" = EXCLUDED."canonicalSource",
  "releaseYear" = EXCLUDED."releaseYear",
  "releaseDate" = EXCLUDED."releaseDate",
  "isNew2026" = EXCLUDED."isNew2026",
  "variantType" = EXCLUDED."variantType",
  "variantLabel" = EXCLUDED."variantLabel";

INSERT INTO public.products ("id", "name", "brand", "badge", "image", "highlights", "variants", "specs", "colors", "rating", "sold", "specsSource", "specsUpdatedAt", "canonicalKey", "canonicalSource", "releaseYear", "releaseDate", "isNew2026", "variantType", "variantLabel")
VALUES ('xperia-1-vii', 'Sony Xperia 1 VII 12GB 256GB', 'Sony', 'Ống kính ZEISS', 'assets/images/phones/sony/dien-thoai-sony-xperia-1-vii.webp', '["6.5 inch OLED BRAVIA 120 Hz","Cảm biến Exmor T"]'::jsonb, '[{"storage":"256 GB","price":31990000,"oldPrice":34990000,"discount":"-9%"},{"storage":"512 GB","price":34990000,"oldPrice":37990000,"discount":"-8%"}]'::jsonb, '{"config":{"os":"đang cập nhật!","chipset":"Snapdragon 8 Elite","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"đang cập nhật!","storage":"256 GB / 512 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"đang cập nhật!","displayTech":"6.5 inch, OLED BRAVIA 4K, 120 Hz","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"Chính 48 MP Exmor T + Siêu rộng 12 MP + Tele 12 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":"5.000 mAh","features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"đang cập nhật!","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"06/2025","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#18181B"},{"name":"Bạc","hex":"#D1D5DB"},{"name":"Xanh Băng","hex":"#BAE6FD"}]'::jsonb, 4.8, '680', '[]'::jsonb, '2026-12-21', 'sony-sony-xperia-1-vii-5g-vn', '', 2025, '2025-06', false, 'official_vn', 'Chính hãng')
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "brand" = EXCLUDED."brand",
  "badge" = EXCLUDED."badge",
  "image" = EXCLUDED."image",
  "highlights" = EXCLUDED."highlights",
  "variants" = EXCLUDED."variants",
  "specs" = EXCLUDED."specs",
  "colors" = EXCLUDED."colors",
  "rating" = EXCLUDED."rating",
  "sold" = EXCLUDED."sold",
  "specsSource" = EXCLUDED."specsSource",
  "specsUpdatedAt" = EXCLUDED."specsUpdatedAt",
  "canonicalKey" = EXCLUDED."canonicalKey",
  "canonicalSource" = EXCLUDED."canonicalSource",
  "releaseYear" = EXCLUDED."releaseYear",
  "releaseDate" = EXCLUDED."releaseDate",
  "isNew2026" = EXCLUDED."isNew2026",
  "variantType" = EXCLUDED."variantType",
  "variantLabel" = EXCLUDED."variantLabel";

INSERT INTO public.products ("id", "name", "brand", "badge", "image", "highlights", "variants", "specs", "colors", "rating", "sold", "specsSource", "specsUpdatedAt", "canonicalKey", "canonicalSource", "releaseYear", "releaseDate", "isNew2026", "variantType", "variantLabel")
VALUES ('xperia-5-v', 'Sony Xperia 5 V', 'Sony', NULL, 'assets/images/phones/sony/sony-xperia-5v.webp', '[]'::jsonb, '[]'::jsonb, '{"battery":"~5.000 mAh, sạc ~30W"}'::jsonb, '[]'::jsonb, NULL, NULL, '[]'::jsonb, NULL, NULL, NULL, NULL, NULL, false, NULL, NULL)
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "brand" = EXCLUDED."brand",
  "badge" = EXCLUDED."badge",
  "image" = EXCLUDED."image",
  "highlights" = EXCLUDED."highlights",
  "variants" = EXCLUDED."variants",
  "specs" = EXCLUDED."specs",
  "colors" = EXCLUDED."colors",
  "rating" = EXCLUDED."rating",
  "sold" = EXCLUDED."sold",
  "specsSource" = EXCLUDED."specsSource",
  "specsUpdatedAt" = EXCLUDED."specsUpdatedAt",
  "canonicalKey" = EXCLUDED."canonicalKey",
  "canonicalSource" = EXCLUDED."canonicalSource",
  "releaseYear" = EXCLUDED."releaseYear",
  "releaseDate" = EXCLUDED."releaseDate",
  "isNew2026" = EXCLUDED."isNew2026",
  "variantType" = EXCLUDED."variantType",
  "variantLabel" = EXCLUDED."variantLabel";

INSERT INTO public.products ("id", "name", "brand", "badge", "image", "highlights", "variants", "specs", "colors", "rating", "sold", "specsSource", "specsUpdatedAt", "canonicalKey", "canonicalSource", "releaseYear", "releaseDate", "isNew2026", "variantType", "variantLabel")
VALUES ('xperia-10-v', 'Sony Xperia 10 VII 8GB 128GB', 'Sony', NULL, 'assets/images/phones/sony/sony-xperia-10v.webp', '[]'::jsonb, '[]'::jsonb, '{"battery":"5.000 mAh"}'::jsonb, '[]'::jsonb, NULL, NULL, '[]'::jsonb, NULL, NULL, NULL, NULL, NULL, false, NULL, NULL)
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "brand" = EXCLUDED."brand",
  "badge" = EXCLUDED."badge",
  "image" = EXCLUDED."image",
  "highlights" = EXCLUDED."highlights",
  "variants" = EXCLUDED."variants",
  "specs" = EXCLUDED."specs",
  "colors" = EXCLUDED."colors",
  "rating" = EXCLUDED."rating",
  "sold" = EXCLUDED."sold",
  "specsSource" = EXCLUDED."specsSource",
  "specsUpdatedAt" = EXCLUDED."specsUpdatedAt",
  "canonicalKey" = EXCLUDED."canonicalKey",
  "canonicalSource" = EXCLUDED."canonicalSource",
  "releaseYear" = EXCLUDED."releaseYear",
  "releaseDate" = EXCLUDED."releaseDate",
  "isNew2026" = EXCLUDED."isNew2026",
  "variantType" = EXCLUDED."variantType",
  "variantLabel" = EXCLUDED."variantLabel";

INSERT INTO public.products ("id", "name", "brand", "badge", "image", "highlights", "variants", "specs", "colors", "rating", "sold", "specsSource", "specsUpdatedAt", "canonicalKey", "canonicalSource", "releaseYear", "releaseDate", "isNew2026", "variantType", "variantLabel")
VALUES ('xperia-x-compact', 'Sony Xperia X Compact', 'Sony', NULL, 'assets/images/phones/sony/sony-xperia-x-compact_2_.webp', '[]'::jsonb, '[]'::jsonb, '{"battery":"~2.700 mAh"}'::jsonb, '[]'::jsonb, NULL, NULL, '[]'::jsonb, NULL, NULL, NULL, NULL, NULL, false, NULL, NULL)
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "brand" = EXCLUDED."brand",
  "badge" = EXCLUDED."badge",
  "image" = EXCLUDED."image",
  "highlights" = EXCLUDED."highlights",
  "variants" = EXCLUDED."variants",
  "specs" = EXCLUDED."specs",
  "colors" = EXCLUDED."colors",
  "rating" = EXCLUDED."rating",
  "sold" = EXCLUDED."sold",
  "specsSource" = EXCLUDED."specsSource",
  "specsUpdatedAt" = EXCLUDED."specsUpdatedAt",
  "canonicalKey" = EXCLUDED."canonicalKey",
  "canonicalSource" = EXCLUDED."canonicalSource",
  "releaseYear" = EXCLUDED."releaseYear",
  "releaseDate" = EXCLUDED."releaseDate",
  "isNew2026" = EXCLUDED."isNew2026",
  "variantType" = EXCLUDED."variantType",
  "variantLabel" = EXCLUDED."variantLabel";
