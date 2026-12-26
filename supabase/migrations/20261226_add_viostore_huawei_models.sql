-- ============================================================================
-- THANH WIND (WEB-TT) — HUAWEI FULL SYNC FROM VIOSTORE (2026-12-26)
-- Project Supabase: iwzobythpyrpamrvvgle
-- Gom: 40 mau Huawei (bao gom cap nhat in-place pura-80-ultra)
-- Schema: day du 22 cot bang public.products | KHONG xoa hang khac
-- ============================================================================

BEGIN;

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-90-rs-ultimate', 'Huawei Mate 90 RS Ultimate', 'Huawei', 'RS / Ultimate', 'Đặc biệt', 'assets/images/phones/huawei/huawei-90-rs-ultimate-16gb-512gb-new-seal-1-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9050 Pro • Pin 6800 mAh"]'::jsonb, '[{"storage":"16/512 GB","price":56990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":64990000,"oldPrice":null,"discount":""},{"storage":"16/2 TB","price":82990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 Pro","cpu":"9 nhân (1x3.1 GHz + 2x2.7 GHz + 4x2.2 GHz + 2x1.75 GHz)","gpu":"đang cập nhật!","ram":"16GB","storage":"16GB | 2TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~90,5% mặt trước","displayTech":"OLED LTPO hai lớp, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 12000 nits","resolution":"1320 x 2848 pixel (~455 ppi)","glassProtection":"kính (Xuanwu Kunlun)","rearCamera":"50 MP chính, f/1.4, OIS\n200 MP tele tiềm vọng, f/2.6, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p@30/240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6800 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 50W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Xuanwu Kunlun), khung titan, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-90-rs-ultimate-16gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-90-rs-ultimate-16gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-90-rs-ultimate-16gb-512gb-new-seal-3-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"RS / Ultimate","specsSource":["https://viostore.vn/huawei-mate-90-rs-ultimate-16gb-2tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-90-rs-ultimate-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 800, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-90-pro-max-collector-s-edition', 'Huawei Mate 90 Pro Max Collector''s Edition', 'Huawei', 'Mate', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-1-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9050 Pro • Pin 6800 mAh"]'::jsonb, '[{"storage":"12/512 GB","price":34990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":40990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":53990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 Pro","cpu":"8 nhân (1x3.4 GHz + 3x2.8 GHz + 4 nhân tiết kiệm điện)","gpu":"đang cập nhật!","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~90,5% mặt trước","displayTech":"OLED LTPO hai lớp, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 12000 nits","resolution":"1320 x 2848 pixel (~455 ppi)","glassProtection":"kính (Kunlun Glass 3)","rearCamera":"50 MP chính, f/1.4, OIS\n200 MP tele tiềm vọng, f/2.6, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p@30/240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6800 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 50W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun Glass 3), khung nhôm, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Vàng đồng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-3-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-4-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-90-pro-max-collectors-edition-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-90-pro-max-collector-s-edition-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 801, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-90-pro-max', 'Huawei Mate 90 Pro Max', 'Huawei', 'Mate', 'Mới 2026', 'assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-1-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9050 hoặc Kirin 9050 Pro ( tùy cấu hình ) • Pin 6800 mAh"]'::jsonb, '[{"storage":"12/512 GB","price":34990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":40990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":53990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 hoặc Kirin 9050 Pro ( tùy cấu hình )","cpu":"8 nhân (1x3.4 GHz + 3x2.8 GHz + 4 nhân tiết kiệm điện)","gpu":"đang cập nhật!","ram":"16GB","storage":"16GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~90,5% mặt trước","displayTech":"OLED LTPO hai lớp, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 12000 nits","resolution":"1320 x 2848 pixel (~455 ppi)","glassProtection":"kính (Kunlun Glass 3)","rearCamera":"50 MP chính, f/1.4, OIS\n200 MP tele tiềm vọng, f/2.6, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p@30/240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6800 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 50W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun Glass 3), khung nhôm, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-3-500x500.png.webp"},{"name":"Vàng đồng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-mate-90-pro-max-12gb-512gb-new-seal-4-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-90-pro-max-16gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-90-pro-max-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 802, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-90-pro', 'Huawei Mate 90 Pro', 'Huawei', 'Mate', 'Mới 2026', 'assets/images/phones/huawei/huawei-mate-90-pro-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.75 inch OLED LTPO","Kirin 9035 • Pin 6600 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":27990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":31990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":33990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":39990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9035","cpu":"9 nhân (1xTaishan 2.85 GHz + 3xTaishan v124 2.27 GHz + 5xTaishan Little 1.72 GHz)","gpu":"Maleoon 935","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,75 inch, ~79,9% mặt trước","displayTech":"OLED LTPO hai lớp, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 12000 nits","resolution":"1080 x 2832 pixel (~449 ppi)","glassProtection":"kính (Kunlun Glass 3)","rearCamera":"50 MP chính, f/1.4, OIS\n50 MP tele tiềm vọng, f/2.1, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p@30/240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 50W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun Glass 3), khung nhôm, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-90-pro-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-90-pro-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-90-pro-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Cam","hex":"#EA580C","image":"assets/images/phones/huawei/huawei-mate-90-pro-12gb-256gb-new-seal-4-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-90-pro-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-90-pro-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 803, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-90', 'Huawei Mate 90', 'Huawei', 'Mate', 'Mới 2026', 'assets/images/phones/huawei/huawei-mate-90-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.75 inch OLED LTPO","Kirin 9030 • Pin 6600 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":22990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":27490000,"oldPrice":null,"discount":""},{"storage":"12/1 TB","price":32990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9030","cpu":"9 nhân (1xTaishan 2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"12GB","storage":"12GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,75 inch, ~90,0% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid","resolution":"1280 x 2832 pixel (~460 ppi)","glassProtection":"kính (Kunlun Glass 3)","rearCamera":"50 MP chính, f/1.4, OIS\n50 MP tele, f/2.2, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR","frontVideo":"4K, 1080p@30/240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun Glass 3), khung nhôm, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-90-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-90-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-90-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Hồng","hex":"#EC4899"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-90-12gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-90-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 804, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-80', 'Huawei Mate 80', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.75 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5750 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":18990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":20490000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":21490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 6.0 (Trung Quốc)","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz + 3x2.15 GHz + 4x1.6 GHz)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,75 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid","resolution":"1280 x 2832 pixel (~460 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n12 MP tele tiềm vọng, f/3.4, OIS, zoom quang 5,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"5750 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Vàng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-3-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-80-16gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-80-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 805, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-80-pro-max-wind', 'Huawei Mate 80 Pro Max Wind', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-2-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 6000 mAh"]'::jsonb, '[{"storage":"16/512 GB","price":27490000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":33990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.0","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"16GB","storage":"16GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~90,2% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 8000 nits","resolution":"1320 x 2848 pixel (~455 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n50 MP tele tiềm vọng, f/2.1, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"6000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm, mặt sau nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Vàng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-3-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-80-pro-max-wind/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-80-pro-max-wind-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 806, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-80-pro-max', 'Huawei Mate 80 Pro Max', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-2-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 6000 mAh"]'::jsonb, '[{"storage":"16/512 GB","price":27490000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":33990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.0","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~90,2% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 8000 nits","resolution":"1320 x 2848 pixel (~455 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n50 MP tele tiềm vọng, f/2.1, OIS, zoom quang 4x\n50 MP tele tiềm vọng, f/3.2, OIS, zoom quang 6,2x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"6000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm, mặt sau nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Vàng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-3-500x500.png.webp"},{"name":"Xanh Lam","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-4-500x500.png.webp"},{"name":"Bạc","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-mate-80-pro-max-16gb-512gb-new-seal-5-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-80-pro-max-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-80-pro-max-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 807, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-80-pro', 'Huawei Mate 80 Pro', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.75 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 5750 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":22490000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":24990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":26990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":30990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 6.0 (Trung Quốc)","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz + 512GB / 1TB 16GB RAM) 9 nhân (2.75 GHz & 2.27 GHz & 1.72 GHz + 256GB / 512GB 12GB RAM)","gpu":"Maleoon 935","ram":"16GB","storage":"16GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,75 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid","resolution":"1280 x 2832 pixel (~460 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n48 MP tele tiềm vọng, f/2.1, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"5750 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm, mặt sau nhựa gia cường sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Vàng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-80-pro-12gb-256gb-new-seal-4-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-80-pro-16gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-80-pro-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 808, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-70-pro-plus', 'Huawei Mate 70 Pro Plus', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-70-pro-plus-16gb-512gb-new-seal-4-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5700 mAh"]'::jsonb, '[{"storage":"16/512 GB","price":20490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 4.3, lên được 7.0","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz Taishan Big + 3x2.15 GHz Taishan Mid + 4x1.53 GHz Cortex-A510)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, tối đa 2500 nits","resolution":"1316 x 2832 pixel (~453 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n48 MP tele tiềm vọng, f/2.1, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.4\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"5700 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung hợp kim titan","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-70-pro-plus-16gb-512gb-new-seal-4-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D"},{"name":"Đen","hex":"#1F2937"},{"name":"Xám","hex":"#94A3B8"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-70-pro-plus/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-70-pro-plus-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 809, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-70-pro-premium-edition', 'Huawei Mate 70 Pro Premium Edition', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-70-pro-12gb-512gb-new-seal-2-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5500 mAh"]'::jsonb, '[{"storage":"12/512 GB","price":15990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 4.3, lên được 7.0","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.4 GHz + 3x2.0 GHz + 4x1.6 GHz)","gpu":"Maleoon 920","ram":"12GB","storage":"12GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, tối đa 2500 nits","resolution":"1316 x 2832 pixel (~453 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n48 MP tele tiềm vọng, f/2.1, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.4\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"5500 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-mate-70-pro-12gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-70-pro-12gb-512gb-new-seal-3-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-70-pro-premium-edition/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-70-pro-premium-edition-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 810, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-70-pro', 'Huawei Mate 70 Pro', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-70-pro-12gb-512gb-new-seal-2-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5500 mAh"]'::jsonb, '[{"storage":"12/512 GB","price":15990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 4.3, lên được 7.0","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz + 3x2.15 GHz + 4x1.6 GHz) - PLR-AL00","gpu":"Maleoon 920","ram":"12GB","storage":"12GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, tối đa 2500 nits","resolution":"1316 x 2832 pixel (~453 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n48 MP tele tiềm vọng, f/2.1, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.4\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K, 1080p, HDR, chống rung điện tử"},"battery":{"capacity":"5500 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-mate-70-pro-12gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Xanh Lá Cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-70-pro-12gb-512gb-new-seal-3-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-70-pro/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-70-pro-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 811, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-70-air', 'Huawei Mate 70 Air', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-70-air-12gb-256gb-new-seal-1-500x500.png.webp',
  '["7 inch OLED LTPO","Kirin 9020A (7 nm) - RAM 12GB và Kirin 9020B (7 nm) - RAM 16GB • Pin 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":14990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":15990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 5.1","chipset":"Kirin 9020A (7 nm) - RAM 12GB và Kirin 9020B (7 nm) - RAM 16GB","cpu":"8 nhân","gpu":"đang cập nhật!","ram":"12GB","storage":"12GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"7 inch, ~91,5% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, PWM 2160Hz, HDR Vivid, tối đa 4000 nits","resolution":"1320 x 2760 pixel (~437 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.8, OIS\n12 MP tele, f/2.4, OIS, zoom quang 3x\n8 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR, chống rung điện tử","frontCamera":"10,7 MP, f/2.2\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"6500 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Chống bụi, nước IP68/IP69","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Bạc","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-mate-70-air-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-70-air-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-70-air-12gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-70-air-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 812, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-50-pro', 'Huawei Mate 50 Pro', 'Huawei', 'Mate', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-mate-50-pro-8gb-512gb-new-seal-1-500x500.png.webp',
  '["6.74 inch OLED LTPO","Snapdragon 8+ Gen 1 4G (4 nm) • Pin 4700 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":11490000,"oldPrice":null,"discount":""},{"storage":"8/512 GB","price":13490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 13 (Quốc tế), HarmonyOS 3.0 (Trung Quốc)","chipset":"Snapdragon 8+ Gen 1 4G (4 nm)","cpu":"8 nhân (1x3.19 GHz Cortex-X2 + 3x2.75 GHz Cortex-A710 + 4x2.0 GHz Cortex-A510)","gpu":"Adreno 730","ram":"8GB","storage":"8GB | 256GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,74 inch, ~91,3% mặt trước","displayTech":"OLED, 1 tỷ màu, 120Hz","resolution":"1212 x 2616 pixel (~428 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n64 MP tele tiềm vọng, f/3.5, OIS, zoom quang 3,5x\n13 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@30/60fps, 1080p@30/60/120/240/480fps, HDR, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.4\nCảm biến TOF 3D, HDR, panorama","frontVideo":"4K@30/60fps, 1080p@30/60/240fps"},"battery":{"capacity":"4700 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược không dây 5W"},"features":{"sensors":"Vân tay quang học dưới màn hình, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay quang học dưới màn hình, nhận diện khuôn mặt, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"1 Nano-SIM hoặc 2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Chống bụi, nước IP68","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-mate-50-pro-8gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Bạc","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-mate-mate-50-pro-8gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Tím","hex":"#7C3AED"},{"name":"Cam","hex":"#EA580C"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate","specsSource":["https://viostore.vn/huawei-mate-50-pro/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-50-pro-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 813, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-hi-enjoy-80-plus', 'Huawei Hi Enjoy 80 Plus', 'Huawei', 'Enjoy', 'Mới 2026', 'assets/images/phones/huawei/huawei-hi-enjoy-80-plus-mau-den-mat-lung-mat-truoc-500x500.jpg.webp',
  '["6.67 inch OLED LTPO","Snapdragon 4 Gen 2 (4 nm) • Pin 6620 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7890000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Hệ điều hành mã nguồn mở, có HarmonyOS Connect","chipset":"Snapdragon 4 Gen 2 (4 nm)","cpu":"8 nhân (2 nhân Cortex-A78 + 6 nhân Cortex-A55)","gpu":"Adreno 613","ram":"12GB","storage":"12GB | 512GB\nKhông có khe thẻ nhớ","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,67 inch","displayTech":"LCD, 16,7 triệu màu, 120Hz, tần số lấy mẫu cảm ứng 240Hz, tối đa 1000 nits","resolution":"720 x 1604 pixel","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính\nĐèn flash LED","rearVideo":"đang cập nhật!","frontCamera":"8 MP, f/2.0","frontVideo":"đang cập nhật!"},"battery":{"capacity":"6620 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 40W\nSạc ngược có dây"},"features":{"sensors":"Vân tay cạnh viền, la bàn, hồng ngoại","security":"Vân tay cạnh viền, la bàn, hồng ngoại","waterDust":"IP64","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 Nano-SIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước Kính aluminosilicate","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh Ngọc","hex":"#15803D","image":"assets/images/phones/huawei/huawei-hi-enjoy-80-plus-mau-den-mat-lung-mat-truoc-500x500.jpg.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-hi-enjoy-80-plus-mau-xanh-ngoc-mat-lung-mat-truoc-500x500.jpg.webp"},{"name":"Trắng Ngọc Trai","hex":"#F8FAFC"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Enjoy","specsSource":["https://viostore.vn/huawei-enjoy-80-plus-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-hi-enjoy-80-plus-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 814, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-90-pro-max', 'Huawei Pura 90 Pro Max', 'Huawei', 'Pura', 'Mới 2026', 'assets/images/phones/huawei/huawei-pura-90-pro-max-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.9 inch OLED LTPO","Kirin 9030S (5 nm) • Pin 6000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":23990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":25990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":27990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":32490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.1","chipset":"Kirin 9030S (5 nm)","cpu":"8 nhân (1x2.7 GHz Taishan Big + 3x2.15 GHz Taishan Mid + 4x1.62 GHz Taishan Little)","gpu":"Maleoon 935F","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,9 inch, ~91,5% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, HDR Vivid","resolution":"1308 x 2880 pixel (~458 ppi)","glassProtection":"Kunlun","rearCamera":"50 MP chính, f/1.4-4.0, OIS\n200 MP tele, f/2.6, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính Kunlun, khung nhôm, mặt sau kính","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh lá cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-pura-90-pro-max-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-pura-90-pro-max-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-90-pro-max-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Vàng","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-pura-90-pro-max-12gb-256gb-new-seal-5-500x500.png.webp"},{"name":"Cam","hex":"#EA580C"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-90-pro-max-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-90-pro-max-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 815, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-90-pro', 'Huawei Pura 90 Pro', 'Huawei', 'Pura', 'Mới 2026', 'assets/images/phones/huawei/huawei-pura-90-pro-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.6 inch OLED LTPO","Kirin 9030S (5 nm) • Pin 6000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":19990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":21490000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":23990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":25990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.1","chipset":"Kirin 9030S (5 nm)","cpu":"8 nhân (1x2.7 GHz Taishan Big + 3x2.15 GHz Taishan Mid + 4x1.62 GHz Taishan Little)","gpu":"Maleoon 935F","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,6 inch, ~90,1% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, HDR Vivid","resolution":"1256 x 2760 pixel (~459 ppi)","glassProtection":"Kunlun 2","rearCamera":"50 MP chính, f/1.4-4.0, OIS\n50 MP tele, f/2.1, OIS, zoom quang 4x\n12,5 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây\nSạc ngược không dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính Kunlun 2, khung nhôm, mặt sau kính","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-90-pro-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Cam","hex":"#EA580C","image":"assets/images/phones/huawei/huawei-pura-90-pro-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-90-pro-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Hồng","hex":"#EC4899","image":"assets/images/phones/huawei/huawei-pura-90-pro-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Xanh lá cây","hex":"#15803D"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-90-pro-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-90-pro-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 816, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-90', 'Huawei Pura 90', 'Huawei', 'Pura', 'Mới 2026', 'assets/images/phones/huawei/huawei-pura-90-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.8 inch OLED LTPO","Kirin 9010s (7 nm) • Pin 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":16990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":18990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":20990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.1","chipset":"Kirin 9010s (7 nm)","cpu":"8 nhân (1xC2T Taishan V121 2.19 GHz + 3xC6T Taishan V121 2.18 GHz + 4xC4T Cortex-A510 1.55 GHz)","gpu":"Maleoon 910","ram":"16GB","storage":"16GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,8 inch, ~89,2% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, HDR Vivid","resolution":"1320 x 2856 pixel (~463 ppi)","glassProtection":"Kunlun","rearCamera":"50 MP chính, f/1.8, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,7x\n12,5 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@480fps, HDR Vivid, chống rung điện tử","frontCamera":"50 MP, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@120fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"6500 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính Kunlun, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-90-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Tím đậm","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-pura-90-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-90-12gb-256gb-new-seal-3-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-90-16gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-90-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 817, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'pura-80-ultra', 'Huawei Pura 80 Ultra', 'Huawei', 'Pura', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-pura-80-ultra-16gb-512gb-new-seal-1-500x500.png.webp',
  '["6.8 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5170 mAh (bản quốc tế) / 5700 mAh (bản Trung Quốc)"]'::jsonb, '[{"storage":"16/512 GB","price":21990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":24990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 5.1 (Trung Quốc)","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz + 3x2.15 GHz + 4x1.6 GHz)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,8 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, HDR Vivid, 120Hz, PWM 1440Hz, tối đa 3000 nits","resolution":"1276 x 2848 pixel (~459 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.6-4.0, OIS\n50 MP tele tiềm vọng, f/2.4, OIS, zoom quang 3,7x\n12,5 MP tele tiềm vọng, f/3.6, OIS, zoom quang 9,4x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"5170 mAh (bản quốc tế) / 5700 mAh (bản Trung Quốc)","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây 20W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc hoặc 1 Nano-SIM + eSIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, khung nhôm, mặt sau kính","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Vàng cao cấp","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-pura-80-ultra-16gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Đen vàng","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-80-ultra-16gb-512gb-new-seal-2-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-80-ultra-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-pura-80-ultra-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 818, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-80-pro-plus', 'Huawei Pura 80 Pro Plus', 'Huawei', 'Pura', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-pura-80-pro-plus-16gb-512gb-new-seal-1-500x500.png.webp',
  '["6.8 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5700 mAh"]'::jsonb, '[{"storage":"16/512 GB","price":19990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":21990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 5.1 (Trung Quốc)","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz + 3x2.15 GHz + 4x1.6 GHz)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,8 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, HDR Vivid, 120Hz, PWM 1440Hz, tối đa 3000 nits","resolution":"1276 x 2848 pixel (~459 ppi)","glassProtection":"Kunlun 2 (Tôi luyện bằng đá bazan)","rearCamera":"50 MP chính, f/1.6-4.0, OIS\n48 MP tele, f/2.1, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"5700 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính Kunlun 2 (Tôi luyện bằng đá bazan), khung nhôm, mặt sau kính","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh lá cây","hex":"#15803D","image":"assets/images/phones/huawei/huawei-pura-80-pro-plus-16gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-80-pro-plus-16gb-512gb-new-seal-4-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-80-pro-plus-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-80-pro-plus-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 819, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-80-pro', 'Huawei Pura 80 Pro', 'Huawei', 'Pura', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-pura-80-pro-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.8 inch OLED LTPO","Kirin 9020 • Pin 5170 mAh (bản quốc tế) / 5700 mAh (bản Trung Quốc)"]'::jsonb, '[{"storage":"12/256 GB","price":16990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":17990000,"oldPrice":null,"discount":""},{"storage":"12/1 TB","price":20490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 5.1 (Trung Quốc)","chipset":"Kirin 9020","cpu":"12 nhân (2x2.5 GHz + 6x2.15 GHz + 4x1.6 GHz)","gpu":"Maleoon 910","ram":"12GB","storage":"12GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,8 inch, ~89,7% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, HDR Vivid, 120Hz, PWM 1440Hz, tối đa 3000 nits","resolution":"1276 x 2848 pixel (~459 ppi)","glassProtection":"Kunlun 2","rearCamera":"50 MP chính, f/1.6-4.0, OIS\n48 MP tele, f/2.1, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"5170 mAh (bản quốc tế) / 5700 mAh (bản Trung Quốc)","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 100W\nSạc không dây 80W\nSạc ngược có dây 18W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc hoặc 2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính Kunlun 2, khung nhôm, mặt sau kính","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen tráng men","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-80-pro-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Trắng tráng men","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-80-pro-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Đỏ tráng men","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-pura-80-pro-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Vàng","hex":"#D4AF37"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-80-pro-12gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-80-pro-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 820, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-80', 'Huawei Pura 80', 'Huawei', 'Pura', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-pura-80-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.6 inch OLED LTPO","Kirin 9010s (7 nm) • Pin 5170 mAh (bản quốc tế) / 5600 mAh (bản Trung Quốc)"]'::jsonb, '[{"storage":"12/256 GB","price":15990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":16990000,"oldPrice":null,"discount":""},{"storage":"12/1 TB","price":18990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 5.1 (Trung Quốc)","chipset":"Kirin 9010s (7 nm)","cpu":"8 nhân","gpu":"Maleoon 910","ram":"12GB","storage":"12GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,6 inch, ~90,3% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, HDR Vivid, 120Hz, PWM 1440Hz, tối đa 2800 nits","resolution":"1256 x 2760 pixel (~459 ppi)","glassProtection":"Kunlun 2","rearCamera":"50 MP chính, f/1.4-4.0, OIS\n12 MP tele tiềm vọng, f/3.4, OIS, zoom quang 5x\n13 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@480fps, HDR Vivid, chống rung điện tử","frontCamera":"13 MP góc siêu rộng, f/2.0, tự lấy nét\nHDR, panorama","frontVideo":"4K, 1080p@240fps, HDR Vivid, chống rung điện tử"},"battery":{"capacity":"5170 mAh (bản quốc tế) / 5600 mAh (bản Trung Quốc)","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính Kunlun 2, khung nhôm, mặt sau kính","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen mờ","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-80-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Vàng mờ","hex":"#D4AF37","image":"assets/images/phones/huawei/huawei-pura-80-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-80-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Xanh lá cây","hex":"#15803D"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Pura","specsSource":["https://viostore.vn/huawei-pura-80-12gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-80-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 821, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-x-collector-s-edition', 'Huawei Pura X Collector''s Edition', 'Huawei', 'Pura X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.3 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 4720 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":25990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":27990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":29990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":33990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 5.0","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz Taishan Big + 3x2.15 GHz Taishan Mid + 4x1.53 GHz Cortex-A510)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,3 inch, ~87,5% mặt trước","displayTech":"OLED LTPO2 gập, 1 tỷ màu, HDR Vivid, 120Hz, hiển thị bìa: Màn hình OLED LTPO2, tối đa 2500 nits","resolution":"1320 x 2120 pixel (~396 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.6, OIS\n8 MP tele, f/2.4, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2\n1,5 MP góc rộng\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"10,7 MP, f/2.2","frontVideo":"1080p, HDR Vivid"},"battery":{"capacity":"4720 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 40W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn\nHỗ trợ liên lạc vệ tinh","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau kính hoặc mặt bọc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Xám","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-5-500x500.png.webp"},{"name":"Xanh lá cây","hex":"#15803D"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Pura X","specsSource":["https://viostore.vn/huawei-pura-x-collectors-edition-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-x-collector-s-edition-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 822, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-x', 'Huawei Pura X', 'Huawei', 'Pura X', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-1-500x500.png.webp',
  '["6.3 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 4720 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":25990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":27990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":29990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":33990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 5.0","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz Taishan Big + 3x2.15 GHz Taishan Mid + 4x1.53 GHz Cortex-A510)","gpu":"Maleoon 920","ram":"12GB","storage":"12GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,3 inch, ~87,5% mặt trước","displayTech":"OLED LTPO2 gập, 1 tỷ màu, HDR Vivid, 120Hz, hiển thị bìa: Màn hình OLED LTPO2, tối đa 2500 nits","resolution":"1320 x 2120 pixel (~396 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.6, OIS\n8 MP tele, f/2.4, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2\n1,5 MP góc rộng\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"10,7 MP, f/2.2","frontVideo":"1080p, HDR Vivid"},"battery":{"capacity":"4720 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 40W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau kính hoặc mặt bọc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Xám","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-x-12gb-256gb-new-seal-4-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Pura X","specsSource":["https://viostore.vn/huawei-pura-x-12gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-x-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 823, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-x-view', 'Huawei Pura X View', 'Huawei', 'Pura X', 'Mới 2026', 'assets/images/phones/huawei/huawei-pura-x-view-12gb-256gb-new-seal-2-500x500.png.webp',
  '["6.39 inch OLED LTPO","Kirin 9030S (5 nm) • Pin 7000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":27990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":29990000,"oldPrice":null,"discount":""},{"storage":"12/1 TB","price":36490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9030S (5 nm)","cpu":"8 nhân (1x2.7 GHz Taishan Big + 3x2.15 GHz Taishan Mid + 4x1.62 GHz Taishan Little)","gpu":"Maleoon 935F","ram":"12GB","storage":"12GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,39 inch, ~92,1% mặt trước","displayTech":"OLED, 1 tỷ màu, 120Hz, PWM 2160Hz, HDR Vivid, tối đa 6500 nits","resolution":"1320 x 2232 pixel (~406 ppi)","glassProtection":"kính (Kunlun)","rearCamera":"200 MP chính, f/1.8, OIS\n50 MP tele tiềm vọng, f/2.6, OIS, zoom quang 3,7x\n8 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"50 MP, f/2.4","frontVideo":"4K@30fps, 1080p@30/120fps, HDR Vivid"},"battery":{"capacity":"7000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, đo độ cao","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun), mặt sau kính, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-pura-x-view-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-x-view-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Xám","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-pura-x-view-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Pura X","specsSource":["https://viostore.vn/huawei-pura-x-view-12gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-x-view-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 824, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-x-max-collector-s-edition', 'Huawei Pura X Max Collector''s Edition', 'Huawei', 'Pura X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-1-500x500.png.webp',
  '["7.7 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 5300 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":43490000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":46990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":49990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":55490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.1","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"7,7 inch, ~89,8% mặt trước","displayTech":"OLED LTPO2 gập, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid\nMàn ngoài: 5,4 inch, 1264 x 1848 pixel, OLED LTPO2, 1 tỷ màu, 120Hz, PWM 1440Hz, kính Huawei Kunlun Glass 2","resolution":"1828 x 2584 pixel (~412 ppi)","glassProtection":"kính (Kunlun 2)","rearCamera":"50 MP chính, f/1.4-4.0, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n12,5 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nCamera màn ngoài: 8 MP, f/2.4","frontVideo":"4K, 1080p, HDR Vivid"},"battery":{"capacity":"5300 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP58/IP59","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun 2), mặt sau kính aluminosilicate, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Cam","hex":"#EA580C","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Xanh dương","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-5-500x500.png.webp"},{"name":"Xanh ô liu","hex":"#0EA5E9"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Pura X","specsSource":["https://viostore.vn/huawei-pura-x-max-collectors-edition-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-x-max-collector-s-edition-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 825, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-pura-x-max', 'Huawei Pura X Max', 'Huawei', 'Pura X', 'Mới 2026', 'assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-1-500x500.png.webp',
  '["7.7 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 5300 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":43490000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":46990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":49990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":55490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 6.1","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"12GB","storage":"12GB | 512GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"7,7 inch, ~89,8% mặt trước","displayTech":"OLED LTPO2 gập, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid\nMàn ngoài: 5,4 inch, 1264 x 1848 pixel, OLED LTPO2, 1 tỷ màu, 120Hz, PWM 1440Hz, kính Huawei Kunlun Glass 2","resolution":"1828 x 2584 pixel (~412 ppi)","glassProtection":"kính (Kunlun 2)","rearCamera":"50 MP chính, f/1.4-4.0, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n12,5 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nCamera màn ngoài: 8 MP, f/2.4","frontVideo":"4K, 1080p, HDR Vivid"},"battery":{"capacity":"5300 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP58/IP59","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Kunlun 2), mặt sau kính aluminosilicate, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Cam","hex":"#EA580C","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Xanh dương","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-pura-x-max-12gb-256gb-new-seal-5-500x500.png.webp"},{"name":"Xanh ô liu","hex":"#0EA5E9"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Pura X","specsSource":["https://viostore.vn/huawei-pura-x-max-12gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-pura-x-max-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 826, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-xt-2-ultimate-design', 'Huawei Mate XT 2 Ultimate Design', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-1-500x500.png.webp',
  '["10.2 inch OLED LTPO","Kirin 9050 Pro • Pin 5600 mAh"]'::jsonb, '[{"storage":"16/256 GB","price":89990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":95990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":102000000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 Pro","cpu":"9 nhân (1x3.1 GHz + 2x2.7 GHz + 4x2.2 GHz + 2x1.75 GHz)","gpu":"Maleoon 955 1056 MHz 6 nhân","ram":"16GB","storage":"16GB | 256GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"10,2 inch, ~91,6% mặt trước","displayTech":"OLED LTPO gập ba, 1 tỷ màu, 90Hz, PWM 1440Hz\nMàn ngoài: 6,5 inch, 1140 x 2442 pixel, OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, kính Xuanwu Kunlun","resolution":"2232 x 3184 pixel (~381 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.5, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@30/60fps, 1080p@30/60fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP góc rộng, f/2.4\nHDR","frontVideo":"4K@30fps, 1080p@30fps, HDR Vivid"},"battery":{"capacity":"5600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây 7,5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Gấp lại 157,2 x 77 x 12,3 mm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Đen Tím","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-3-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-xt-2-ultimate-design-16gb-256gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-xt-2-ultimate-design-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 827, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-x6-collector-s-edition', 'Huawei Mate X6 Collector''s Edition', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-1-500x500.png.webp',
  '["7.93 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5200 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":35490000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":37990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":42990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":47990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 4.3 (Trung Quốc)","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz + 3x2.15 GHz + 4x1.53 GHz)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 1TB, UFS 4.x","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"7,93 inch, ~91,5% mặt trước","displayTech":"OLED LTPO gập, 1 tỷ màu, 120Hz, HDR Vivid, tối đa 1800 nits\nMàn ngoài: 6,45 inch, 1080 x 2440 pixel, OLED LTPO, 120Hz, HDR, Basalt Tempered Kunlun Glass 2, tối đa 2500 nits","resolution":"2240 x 2440 pixel (~418 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n48 MP tele tiềm vọng, f/3.0, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nCamera màn ngoài: 8 MP, f/2.4\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"5200 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau sợi nylon hoặc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xám","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Xanh dương","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-5-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-x6-collectors-edition-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-x6-collector-s-edition-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 828, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-x6', 'Huawei Mate X6', 'Huawei', 'Mate X', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-1-500x500.png.webp',
  '["7.93 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5110 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":35490000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":37990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":42990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":47990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 4.3 (Trung Quốc)","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.5 GHz + 3x2.15 GHz + 4x1.53 GHz)","gpu":"Maleoon 920","ram":"12GB","storage":"12GB | 512GB, UFS 4.x","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"7,93 inch, ~91,5% mặt trước","displayTech":"OLED LTPO gập, 1 tỷ màu, 120Hz, HDR Vivid, tối đa 1800 nits\nMàn ngoài: 6,45 inch, 1080 x 2440 pixel, OLED LTPO, 120Hz, HDR, kính Kunlun Glass 2, tối đa 2500 nits","resolution":"2240 x 2440 pixel (~418 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n48 MP tele tiềm vọng, f/3.0, OIS, zoom quang 4x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nCamera màn ngoài: 8 MP, f/2.4\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"5110 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau sợi nylon hoặc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xám","hex":"#94A3B8","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Xanh dương","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-mate-x6-12gb-256gb-new-seal-5-500x500.png.webp"},{"name":"Trắng","hex":"#F8FAFC"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-x6-12gb-512gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-x6-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 829, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-x7-collector-s-edition', 'Huawei Mate X7 Collector''s Edition', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-1-500x500.png.webp',
  '["8 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 5600 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":46990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":49990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":53990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":57990000,"oldPrice":null,"discount":""},{"storage":"20/1 TB","price":68990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 6.0 (Trung Quốc)","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"20GB","storage":"20GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"8 inch, ~89,6% mặt trước","displayTech":"OLED LTPO gập, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 2500 nits\nMàn ngoài: 6,49 inch, 1080 x 2444 pixel, OLED LTPO, 120Hz, PWM 1440Hz, HDR, Basalt tempered Kunlun Gen 2, tối đa 3000 nits","resolution":"2210 x 2416 pixel (~412 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.5, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nCamera màn ngoài: 8 MP, f/2.4\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"5600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP58/IP59","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc (bản quốc tế)\n2 Nano-SIM (bản Trung Quốc)","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau sợi nylon hoặc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng gấm","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Đỏ tinh vân","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Xanh lam","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-5-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-x7-collectors-edition-20gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-x7-collector-s-edition-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 830, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-x7', 'Huawei Mate X7', 'Huawei', 'Mate X', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-1-500x500.png.webp',
  '["8 inch OLED LTPO","Kirin 9030 Pro (6 nm) • Pin 5600 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":46990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":49990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":53990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":57990000,"oldPrice":null,"discount":""},{"storage":"20/1 TB","price":68990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"EMUI 15 (Quốc tế), HarmonyOS 6.0 (Trung Quốc)","chipset":"Kirin 9030 Pro (6 nm)","cpu":"9 nhân (1x2.75 GHz + 4x2.27 GHz + 4x1.72 GHz)","gpu":"Maleoon 935","ram":"16GB","storage":"16GB | 1TB, UFS 4.x","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"8 inch, ~89,6% mặt trước","displayTech":"OLED LTPO gập, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 2500 nits\nMàn ngoài: 6,49 inch, 1080 x 2444 pixel, OLED LTPO, 120Hz, PWM 1440Hz, HDR, kính Kunlun Glass 2, tối đa 3000 nits","resolution":"2210 x 2416 pixel (~412 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.5, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nCamera màn ngoài: 8 MP, f/2.4\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"5600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP58/IP59","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM + eSIM, dùng 2 SIM cùng lúc (bản quốc tế)\n2 Nano-SIM (bản Trung Quốc)","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau sợi nylon hoặc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng gấm","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Đỏ tinh vân","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Xanh lam","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-mate-x7-12gb-256gb-new-seal-4-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-x7-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-x7-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 831, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-x8-collector-s-edition', 'Huawei Mate X8 Collector''s Edition', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-1-500x500.png.webp',
  '["8.2 inch OLED LTPO","Kirin 9050 Pro (5 nm) • Pin 6200 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":56890000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":64890000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":56990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":58990000,"oldPrice":null,"discount":""},{"storage":"16/2 TB","price":79990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 Pro (5 nm)","cpu":"9 nhân (1x3.1 GHz + 2x2.7 GHz + 4x2.2 GHz + 2x1.75 GHz)","gpu":"Maleoon 955","ram":"16GB","storage":"16GB | 2TB, UFS 4.x","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"8,2 inch, ~90,5% mặt trước","displayTech":"OLED LTPO gập, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 8000 nits\nMàn ngoài: 6,54 inch, 1132 x 2444 pixel, OLED LTPO, 120Hz, PWM 1440Hz, HDR, Xuanwu Kunlun Glass, tối đa 12000 nits","resolution":"2340 x 2424 pixel (~412 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.5, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP góc siêu rộng, f/2.4\nCamera màn ngoài: 8 MP góc siêu rộng, f/2.4\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"6200 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau sợi nylon hoặc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Xanh lá","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-5-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-x8-collectors-edition-16gb-2tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-x8-collector-s-edition-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 832, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-x8', 'Huawei Mate X8', 'Huawei', 'Mate X', 'Mới 2026', 'assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-1-500x500.png.webp',
  '["8.2 inch OLED LTPO","Kirin 9050 Pro (5 nm) • Pin 6200 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":56890000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":64890000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":56990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":58990000,"oldPrice":null,"discount":""},{"storage":"16/2 TB","price":79990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 Pro (5 nm)","cpu":"9 nhân (1x3.1 GHz + 2x2.7 GHz + 4x2.2 GHz + 2x1.75 GHz)","gpu":"Maleoon 955","ram":"16GB","storage":"16GB | 1TB, UFS 4.x","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"8,2 inch, ~90,5% mặt trước","displayTech":"OLED LTPO gập, 1 tỷ màu, 120Hz, PWM 1440Hz, HDR Vivid, tối đa 8000 nits\nMàn ngoài: 6,54 inch, 1132 x 2444 pixel, OLED LTPO, 120Hz, PWM 1440Hz, HDR, kính Kunlun Glass 3, tối đa 12000 nits","resolution":"2340 x 2424 pixel (~412 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.5, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K, 1080p@960fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP góc siêu rộng, f/2.4\nCamera màn ngoài: 8 MP góc siêu rộng, f/2.4\nHDR, panorama","frontVideo":"4K, 1080p"},"battery":{"capacity":"6200 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau sợi nylon hoặc da sinh thái, khung nhôm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Xanh lá","hex":"#15803D","image":"assets/images/phones/huawei/huawei-mate-x8-12gb-256gb-new-seal-5-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-x8-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-x8-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 833, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-xts-ultimate-design', 'Huawei Mate XTs Ultimate Design', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-xts-ultimate-design-16gb-256gb-new-seal-2-500x500.png.webp',
  '["10.2 inch OLED LTPO","Kirin 9020 (7 nm) • Pin 5600 mAh"]'::jsonb, '[{"storage":"16/256 GB","price":57990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":60990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":61990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 5.1","chipset":"Kirin 9020 (7 nm)","cpu":"8 nhân (1x2.4 GHz + 3x2.0 GHz + 4x1.6 GHz)","gpu":"Maleoon 920","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"10,2 inch, ~91,9% mặt trước","displayTech":"OLED LTPO gập ba, 1 tỷ màu, 90Hz, PWM 1440Hz\nMàn ngoài: 6,4 inch, 1008 x 2232 pixel, kép (2/3 màn hình chính)","resolution":"2232 x 3184 pixel (~381 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n12 MP tele tiềm vọng, f/3.4, OIS, zoom quang 5,5x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@30/60fps, 1080p@30/60fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nHDR","frontVideo":"4K@30fps, 1080p@30fps, HDR Vivid"},"battery":{"capacity":"5600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây 7,5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Gấp lại 156,7 x 73,5 x 12,8 mm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-xts-ultimate-design-16gb-256gb-new-seal-2-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-xts-ultimate-design-16gb-256gb-new-seal-3-500x500.png.webp"},{"name":"Tím","hex":"#7C3AED","image":"assets/images/phones/huawei/huawei-mate-xts-ultimate-design-16gb-256gb-new-seal-4-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-xts-ultimate-design-16gb-1tb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-xts-ultimate-design-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 834, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-xt-2-ultimate-design-lingdun-anti-spy-screen', 'Huawei Mate XT 2 Ultimate Design Lingdun Anti-Spy Screen', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-1-500x500.png.webp',
  '["10.2 inch OLED LTPO","Kirin 9050 Pro • Pin 5600 mAh"]'::jsonb, '[{"storage":"16/256 GB","price":89990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":95990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":102000000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 7.0","chipset":"Kirin 9050 Pro","cpu":"9 nhân (1x3.1 GHz + 2x2.7 GHz + 4x2.2 GHz + 2x1.75 GHz)","gpu":"Maleoon 955 1056 MHz 6 nhân","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"10,2 inch, ~91,6% mặt trước","displayTech":"OLED LTPO gập ba, 1 tỷ màu, 90Hz, PWM 1440Hz\nMàn ngoài: 6,5 inch, 1140 x 2442 pixel, OLED LTPO, 1 tỷ màu, 120Hz, PWM 1440Hz, kính Xuanwu Kunlun","resolution":"2232 x 3184 pixel (~381 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.5, OIS\n50 MP tele tiềm vọng, f/2.2, OIS, zoom quang 3,5x\n40 MP góc siêu rộng, f/2.2\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@30/60fps, 1080p@30/60fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP góc rộng, f/2.4\nHDR","frontVideo":"4K@30fps, 1080p@30fps, HDR Vivid"},"battery":{"capacity":"5600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây 7,5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế, đo độ cao","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Gấp lại 157,2 x 77 x 12,3 mm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC","image":"assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-1-500x500.png.webp"},{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-2-500x500.png.webp"},{"name":"Đen Tím","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-xt-2-ultimate-design-16gb-512gb-new-seal-3-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2026',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-xt-2-ultimate-design-lingdun-anti-spy-screen/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-xt-2-ultimate-design-lingdun-anti-spy-screen-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 835, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-mate-xt-ultimate-design', 'Huawei Mate XT Ultimate Design', 'Huawei', 'Mate X', 'Đặc biệt', 'assets/images/phones/huawei/huawei-mate-xt-extraordinary-master-16gb-1tb-ruihong-new-seal-2-500x500.png.webp',
  '["10.2 inch OLED LTPO","Kirin 9010 (7 nm) • Pin 5600 mAh"]'::jsonb, '[{"storage":"16/1 TB","price":53990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 4.2","chipset":"Kirin 9010 (7 nm)","cpu":"8 nhân (1x2.3 GHz Taishan Big + 3x2.18 GHz Taishan Mid + 4x1.55 GHz Cortex-A510)","gpu":"Maleoon 910","ram":"16GB","storage":"16GB | 1TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"10,2 inch, ~91,9% mặt trước","displayTech":"OLED LTPO gập ba, 1 tỷ màu, 90Hz\nMàn ngoài: 6,4 inch, 1008 x 2232 pixel, kép (2/3 màn hình chính)","resolution":"2232 x 3184 pixel (~381 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.4, OIS\n12 MP tele tiềm vọng, f/3.4, OIS, zoom quang 5,5x\n12 MP góc siêu rộng, f/2.2, 120˚\nLấy nét laser, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@30/60fps, 1080p@30/60fps, HDR Vivid, chống rung điện tử","frontCamera":"8 MP, f/2.2\nHDR","frontVideo":"4K@30fps, 1080p@30fps"},"battery":{"capacity":"5600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 66W\nSạc không dây 50W\nSạc ngược có dây 5W\nSạc ngược không dây 7,5W"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế\nHỗ trợ liên lạc vệ tinh (tại Trung Quốc)","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Hỗ trợ liên lạc vệ tinh"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"156,7 x 219 x 3,6-4,8 mm","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Đen","hex":"#1F2937","image":"assets/images/phones/huawei/huawei-mate-xt-extraordinary-master-16gb-1tb-ruihong-new-seal-2-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Mate X","specsSource":["https://viostore.vn/huawei-mate-xt-ultimate-design/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-mate-xt-ultimate-design-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 836, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-enjoy-50z', 'Huawei Enjoy 50z', 'Huawei', 'Enjoy', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-enjoy-50z-mau-den-500x500.jpg',
  '["6.52 inch OLED LTPO","Huawei không công bố tên chip • Pin 5000 mAh"]'::jsonb, '[{"storage":"6/128 GB","price":3790000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 2.0","chipset":"Huawei không công bố tên chip","cpu":"8 nhân","gpu":"đang cập nhật!","ram":"8GB","storage":"8GB | 256GB\nCó khe thẻ nhớ","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,52 inch","displayTech":"LCD","resolution":"720 x 1600 pixel (~269 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính, f/1.8\n2 MP macro\n2 MP","rearVideo":"đang cập nhật!","frontCamera":"5 MP, f/2.2","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 22,5W"},"features":{"sensors":"Vân tay cạnh viền, la bàn","security":"Vân tay cạnh viền, la bàn","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"164,3 x 75,8 x 8,9 mm, nặng 188 g","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh dương","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-enjoy-50z-mau-den-500x500.jpg"},{"name":"Xanh lá","hex":"#15803D"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Enjoy","specsSource":["https://viostore.vn/huawei-enjoy-50z-256gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-enjoy-50z-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 837, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-enjoy-50-pro', 'Huawei Enjoy 50 Pro', 'Huawei', 'Enjoy', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-enjoy-50-pro-mau-trang-500x500.jpg.webp',
  '["6.7 inch OLED LTPO","Snapdragon 680 (6 nm) • Pin 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":4890000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":5490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 2.0","chipset":"Snapdragon 680 (6 nm)","cpu":"8 nhân (4x2.4 GHz + 4x1.9 GHz)","gpu":"Adreno 610","ram":"8GB","storage":"8GB | 256GB\nKhông có khe thẻ nhớ","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,7 inch","displayTech":"LCD, 90Hz, tần số lấy mẫu cảm ứng 270Hz, tối đa 500 nits","resolution":"1080 x 2388 pixel (~391 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP chính\n2 MP macro\n2 MP đo chiều sâu","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 40W"},"features":{"sensors":"Vân tay cạnh viền, la bàn","security":"Vân tay cạnh viền, la bàn","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"163,3 x 74,7 x 8,4 mm, nặng 195 g","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh dương","hex":"#2563EB","image":"assets/images/phones/huawei/huawei-enjoy-50-pro-mau-trang-500x500.jpg.webp"},{"name":"Xanh lá","hex":"#15803D","image":"assets/images/phones/huawei/huawei-enjoy-50-pro-mau-xanh-la-500x500.jpg"},{"name":"Trắng","hex":"#F8FAFC"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Enjoy","specsSource":["https://viostore.vn/huawei-enjoy-50-pro-256gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-enjoy-50-pro-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 838, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'huawei-enjoy-60-pro', 'Huawei Enjoy 60 Pro', 'Huawei', 'Enjoy', 'Chính hãng / Nội địa', 'assets/images/phones/huawei/huawei-enjoy-60-pro-mau-xanh-la-500x500.jpg.webp',
  '["6.8 inch OLED LTPO","Snapdragon 680 (6 nm) • Pin 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5390000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":5990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"HarmonyOS 3.0","chipset":"Snapdragon 680 (6 nm)","cpu":"8 nhân (4x2.4 GHz + 4x1.9 GHz)","gpu":"Adreno 610","ram":"8GB","storage":"8GB | 256GB\nKhông có khe thẻ nhớ","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,8 inch","displayTech":"LCD, 90Hz, tần số lấy mẫu cảm ứng 270Hz","resolution":"1080 x 2388 pixel (~385 ppi)","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 + 2 MP đo chiều sâu","rearVideo":"đang cập nhật!","frontCamera":"8 MP, f/2.0","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 40W"},"features":{"sensors":"Vân tay cạnh viền, la bàn","security":"Vân tay cạnh viền, la bàn","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G / 5G","sim":"2 Nano-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"164,6 x 75,6 x 8,55 mm, nặng 193 g","releaseDate":"đang cập nhật!","variantNote":"New Seal / Nội địa"}}'::jsonb, '[{"name":"Xanh lá","hex":"#15803D","image":"assets/images/phones/huawei/huawei-enjoy-60-pro-mau-xanh-la-500x500.jpg.webp"},{"name":"Bạc","hex":"#94A3B8"},{"name":"Đen","hex":"#1F2937"}]'::jsonb,
  NULL, NULL, 'VioStore', 'cn_domestic', 'New Seal / Nội địa', '2025',
  '{"series":"Enjoy","specsSource":["https://viostore.vn/huawei-enjoy-60-pro-256gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"huawei-huawei-enjoy-60-pro-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 839, now(), now()
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  series = EXCLUDED.series,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  highlights = EXCLUDED.highlights,
  variants = EXCLUDED.variants,
  specs = EXCLUDED.specs,
  colors = EXCLUDED.colors,
  rating = COALESCE(EXCLUDED.rating, public.products.rating),
  sold = COALESCE(EXCLUDED.sold, public.products.sold),
  price_source = COALESCE(EXCLUDED.price_source, public.products.price_source),
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = true,
  is_legacy = false,
  updated_at = now();

COMMIT;

-- Kiem chung sau khi chay:
SELECT id, name, series, price_source, image, is_published, is_legacy FROM public.products WHERE lower(brand) = 'huawei' ORDER BY series, name;
SELECT brand, COUNT(*) AS so_luong FROM public.products WHERE is_published = true GROUP BY brand ORDER BY brand;
