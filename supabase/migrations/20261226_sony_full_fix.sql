-- ============================================================================
-- THANH WIND (WEB-TT) — SONY FULL FIX & COMPLETE VIOSTORE SYNC (2026-12-26)
-- Project Supabase: iwzobythpyrpamrvvgle
-- Gom: 31 mau Sony cong khai (100% co anh hop le) + 2 mau cu thieu anh (is_published=false)
-- Dong bo price_source = 'Tổng hợp' cho TOAN BO bang public.products
-- Schema: day du 22 cot bang public.products | KHONG xoa du lieu hang khac
-- ============================================================================

BEGIN;

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-1-viii', 'Sony Xperia 1 VIII', 'Sony', 'Xperia 1', 'Mới 2026', 'assets/images/phones/sony/sony-xperia-1-mark-viii-mark-8-256gb-moi-nguyen-seal-13-500x500.png.webp',
  '["6.5 inch OLED 120Hz","Snapdragon 8 Elite Gen 5 • Pin 5000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":35990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":37990000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":38990000,"oldPrice":null,"discount":""},{"storage":"16/1 TB","price":39990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, lên được Android 17, nâng cấp tối đa 4 đời Android","chipset":"Snapdragon 8 Elite Gen 5","cpu":"8 nhân (2x4.6 GHz Oryon V3 Phoenix L + 6x3.62 GHz Oryon V3 Phoenix M)","gpu":"Adreno 840","ram":"12 GB","storage":"16GB | 1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Hỗ trợ thẻ nhớ mở rộng 2 TB"},"cameraDisplay":{"screenSize":"6,5 inch, ~86,5% mặt trước","displayTech":"OLED 120 Hz, HDR, DCI-P3 100%, BRAVIA Sunlight Vision","resolution":"1080 x 2340 pixels (FullHD+)","glassProtection":"kính (Gorilla Glass Victus 2)","rearCamera":"48 MP chính, f/1.9, OIS\n48 MP tele tiềm vọng, f/2.8, OIS, zoom quang 2,9x\n48 MP góc siêu rộng, f/2.0\nỐng kính Zeiss, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@24/30/60/120fps, 1080p@30/60/120fps, HDR, chống rung điện tử","frontCamera":"12 MP (f/2.0)","frontVideo":"4K@30/60fps, 1080p@30/60fps, chống rung điện tử"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 30W\nSạc không dây 15W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP65/IP68","audio":"đang cập nhật!","special":"Ống kính ZEISS T*"},"connectivity":{"network":"5G","sim":"1 Nano-SIM + eSIM, dùng 2 SIM cùng lúc","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Gorilla Glass Victus 2), mặt sau kính (Gorilla Glass Victus), khung nhôm","releaseDate":"08/2026","variantNote":"New Seal / Quốc tế"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0","image":"assets/images/phones/sony/sony-xperia-1-mark-viii-mark-8-256gb-moi-nguyen-seal-13-500x500.png.webp"},{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/sony/sony-xperia-1-mark-viii-mark-8-256gb-moi-nguyen-seal-14-500x500.png.webp"},{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/sony-xperia-1-mark-viii-mark-8-256gb-moi-nguyen-seal-15-500x500.png.webp"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'New Seal / Quốc tế', '2026',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/xperia-1-viii-mark-8-16gb-1tb/","https://viostore.vn/xperia-1-viii-mark-8-16gb-512gb/","https://viostore.vn/xperia-1-viii-mark-8-12gb-512gb/","https://viostore.vn/xperia-1-viii-mark-8/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-xperia-1-viii-vs","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 900, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-1-vii', 'Sony Xperia 1 VII', 'Sony', 'Xperia 1', 'Flagship', 'assets/images/phones/sony/sony-xperia-1-mark-vii-mark-7-moi-12gb-256gb-nguyen-seal-12-500x500.png.webp',
  '["6.5 inch OLED 120Hz","Snapdragon 8 Elite • Pin 5000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":24990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":26990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, nâng cấp tối đa 4 đời Android","chipset":"Snapdragon 8 Elite","cpu":"8 nhân (2x4.32 GHz Oryon V2 Phoenix L + 6x3.53 GHz Oryon V2 Phoenix M)","gpu":"Adreno","ram":"12 GB","storage":"12GB | 512GB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Hỗ trợ thẻ nhớ mở rộng 2 TB"},"cameraDisplay":{"screenSize":"6,5 inch, ~86,5% mặt trước","displayTech":"OLED 120 Hz, DCI-P3 100%, BT.2020, 10-bit, cảm biến ánh sáng trước/sau","resolution":"1080 x 2340 pixels (FullHD+)","glassProtection":"kính (Gorilla Glass Victus 2)","rearCamera":"48 MP chính, f/1.9, OIS\n12 MP tele, f/2.3, OIS, zoom quang 3,5x\n48 MP góc siêu rộng, f/2.0\nỐng kính Zeiss, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@24/30/60/120fps, 1080p@30/60/120fps, HDR, chống rung điện tử","frontCamera":"12 MP (f/2.0)","frontVideo":"4K@30/60fps, 1080p@30/60fps, chống rung điện tử"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 30W\nSạc không dây 15W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP65/IP68","audio":"đang cập nhật!","special":"Ống kính ZEISS T*"},"connectivity":{"network":"5G","sim":"1 Nano-SIM + eSIM hoặc 2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"đang cập nhật!","weight":"197 g","materials":"Mặt trước kính (Gorilla Glass Victus 2), mặt sau kính (Gorilla Glass Victus), khung nhôm","releaseDate":"06/2025","variantNote":"New Seal / Quốc tế"}}'::jsonb, '[{"name":"Tím","hex":"#6D28D9","image":"assets/images/phones/sony/sony-xperia-1-mark-vii-mark-7-moi-12gb-256gb-nguyen-seal-12-500x500.png.webp"},{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/sony-xperia-1-mark-vii-mark-7-moi-12gb-256gb-nguyen-seal-13-500x500.png.webp"},{"name":"Xanh lá","hex":"#3F6212"}]'::jsonb,
  4.8, '680', 'Tổng hợp', 'cn_domestic', 'New Seal / Quốc tế', '2025',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/xperia-1-vii-mark-7-512gb/","https://viostore.vn/xperia-1-vii-mark-7-moi/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-xperia-1-vii-vs","canonicalSource":"VioStore","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 901, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-10-viii', 'Sony Xperia 10 VIII', 'Sony', 'Xperia 10', 'Mới 2026', 'assets/images/phones/sony/dien-thoai-sony-xperia-10-viii-1.webp',
  '["6.1 inch FHD+ OLED 120 Hz","Snapdragon 6 Gen 3, pin 5000 mAh"]'::jsonb, '[{"storage":"128 GB","price":16490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16","chipset":"Snapdragon 6 Gen 3","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"8 GB (+6 GB RAM ảo)","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC tối đa 2 TB"},"cameraDisplay":{"screenSize":"6.1 inches","displayTech":"FHD+ OLED, 120 Hz, cảm ứng 120 Hz, DCI-P3 100%","resolution":"1080 x 2340 pixels (FullHD+)","glassProtection":"Corning Gorilla Glass Victus 2","rearCamera":"50 MP (cảm biến 1/1.56 inch, OIS) + 13 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65/IP68","audio":"Loa stereo hướng trước, Hi-Res Audio, 360 Reality Audio, jack 3.5 mm","special":"Nút chụp vật lý riêng; cam kết 4 thế hệ Android & 6 năm bảo mật"},"connectivity":{"network":"5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"153 x 72 x 8.3 mm","weight":"168 g","materials":"đang cập nhật!","releaseDate":"2026","variantNote":"Chính hãng VN (đối chiếu giá niêm yết vs dự kiến 13,49 triệu trên CellphoneS)"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'official_vn', 'Chính hãng', '2026',
  '{"series":"Xperia 10","specsSource":["https://cellphones.com.vn/dien-thoai-sony-xperia-10-viii.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-10-viii-5g-vn","canonicalSource":"VioStore","releaseYear":2026,"isNew2026":true}'::jsonb, false, true, 902, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-5-iv', 'Sony Xperia 5 IV', 'Sony', 'Xperia 5', 'Compact', 'assets/images/phones/sony/PDX-224_Primary-Image_Black_hyperc.png.webp',
  '["6.1 inch OLED 120Hz","SM8450 Snapdragon 8 thế hệ 1 • Pin 5000 mAh"]'::jsonb, '[{"storage":"128 GB","price":5190000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 12, lên được Android 13","chipset":"Qualcomm SM8450 Snapdragon 8 thế hệ 1 (4 nm)","cpu":"GPU: Adreno 730","gpu":"Adreno 730","ram":"8 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.1 inches","displayTech":"OLED, (21:9), 1 tỷ màu, 120Hz, HDR","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"Camera góc rộng: 12MP, f/1.7, 1.8µm Camera tele: 12MP, f/2.4, 60 mm, OIS Camera góc siêu rộng: 12MP, f/2.2, 124˚, 16mm, PDAF","rearVideo":"4K@24/25/30/60/120fps HDR 1080p@30/60/120fps Con quay hồi chuyển 5 trục EIS, OIS","frontCamera":"Camera góc rộng: 12MP, f/2.0, 24mm, 1 / 2.9 \", 1.25µm","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh, 50% trong 30 phút (được quảng cáo) Sạc không dây Sạc không dây ngược USB Power Delivery 3.0"},"features":{"sensors":"Cảm biến gia tốc, Cảm biến tiệm cận, Cảm biến ánh sáng, La bàn, Con quay hồi chuyển, Cảm biến áp kế","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 SIM (Nano-SIM)","wifi":"Wi-Fi 802.11 a / b / g / n / ac / 6e, ba băng tần, Wi-Fi Direct, DLNA, điểm phát sóng","bluetooth":"5.2, A2DP, aptX HD, LE","gps":"Có, với A-GPS băng tần kép, GLONASS, BDS, GALILEO, QZSS","other":"đang cập nhật!"},"design":{"dimensions":"156 x 67 x 8,2 mm","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"09/2022","variantNote":"Bản Nhật / 2 SIM"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/PDX-224_Primary-Image_Black_hyperc.png.webp"},{"name":"Xanh lá","hex":"#3F6212"},{"name":"Trắng","hex":"#E2E8F0"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / 2 SIM', '2022',
  '{"series":"Xperia 5","specsSource":["https://viostore.vn/sony-xperia-5-iv-5-mark-4-5g-128gb-nhat-2-sim/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-xperia-5-iv-vs","canonicalSource":"VioStore","releaseYear":2022,"isNew2026":false}'::jsonb, true, false, 903, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-5-v', 'Sony Xperia 5 V', 'Sony', 'Xperia 5', 'Compact', 'assets/images/phones/sony/132.png.webp',
  '["6.1 inch OLED 120Hz","Snapdragon 8 Gen 2 • Pin 5000 mAh"]'::jsonb, '[{"storage":"128 GB","price":8590000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13 (có thể nâng cấp)","chipset":"Snapdragon 8 Gen 2","cpu":"8 nhân (1x3.2 GHz Cortex-X3 + 2x2.8 GHz Cortex-A715 + 2x2.8 GHz Cortex-A710 + 3x2.0 GHz Cortex-A510)","gpu":"Adreno 740","ram":"~8 GB","storage":"128 GB / 256 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6,1 inch, ~83,0% mặt trước","displayTech":"OLED FHD+ 120 Hz (21:9)","resolution":"1080 x 2520 pixel (~449 ppi)","glassProtection":"kính (Gorilla Glass Victus 2)","rearCamera":"48 MP chính, f/1.9, OIS\n12 MP góc siêu rộng, f/2.2\nỐng kính Zeiss, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@24/25/30/60/120fps, 1080p@30/60/120fps, HDR","frontCamera":"12 MP","frontVideo":"4K@30fps, 1080p@30/60fps, chống rung điện tử"},"battery":{"capacity":"~5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 30W\nCó sạc không dây\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP65/IP68","audio":"Loa stereo, jack 3.5 mm","special":"Ống kính ZEISS T*"},"connectivity":{"network":"5G","sim":"1 Nano-SIM + eSIM hoặc 2 Nano-SIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Gorilla Glass Victus 2), mặt sau kính, khung nhôm","releaseDate":"09/2023","variantNote":"Bản Nhật / 2 SIM"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/132.png.webp"},{"name":"Bạc","hex":"#E2E8F0"},{"name":"Xanh dương","hex":"#2563EB"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / 2 SIM', '2023',
  '{"series":"Xperia 5","specsSource":["https://viostore.vn/sony-xperia-5-v-5-mark-5-5g-128gb-nhat-2-sim/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-xperia-5-v-vs","canonicalSource":"VioStore","releaseYear":2023,"isNew2026":false}'::jsonb, true, false, 904, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-10-v', 'Sony Xperia 10 V', 'Sony', 'Xperia 10', 'Tầm trung', 'assets/images/phones/sony/155.png.webp',
  '["6.1 inch OLED","Snapdragon 695 5G • Pin 5000 mAh"]'::jsonb, '[{"storage":"128 GB","price":3990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13 (có thể nâng cấp)","chipset":"Snapdragon 695 5G","cpu":"8 nhân (2x2.2 GHz + 6x1.7 GHz) GPU: Adreno 619","gpu":"Adreno 619","ram":"~6 GB / 8 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"~6.1 inches","displayTech":"OLED, Gorilla Glass Victus 1 tỷ màu, HDR, Triluminos display, 60Hz","resolution":"1080 x 2520 pixel","glassProtection":"đang cập nhật!","rearCamera":"48 MP + 8 MP góc rộng + 8 MP tele 2x","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"~5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 21W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65/IP68","audio":"Loa stereo, jack 3.5 mm","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"1 Nano-SIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"~159 g","materials":"đang cập nhật!","releaseDate":"05/2023","variantNote":"Bản Nhật / 5G"}}'::jsonb, '[{"name":"Trắng","hex":"#E2E8F0","image":"assets/images/phones/sony/155.png.webp"},{"name":"Xanh lá","hex":"#3F6212"},{"name":"Tím","hex":"#6D28D9"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / 5G', '2023',
  '{"series":"Xperia 10","specsSource":["https://viostore.vn/sony-xperia-10-v-mark-5-5g-128g/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-xperia-10-v-vs","canonicalSource":"VioStore","releaseYear":2023,"isNew2026":false}'::jsonb, true, false, 905, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'xperia-x-compact', 'Sony Xperia X Compact', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ 2016', 'assets/images/phones/sony/sony-xperia-x-compact_2_.webp',
  '["4.6 inch HD nhỏ gọn","Camera sau 23 MP"]'::jsonb, '[{"storage":"32 GB","price":null,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android","chipset":"Snapdragon 650","cpu":"đang cập nhật!","gpu":"Adreno 510","ram":"3 GB","storage":"32 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"4.6 inches","displayTech":"IPS LCD HD","resolution":"720 x 1280 pixels","glassProtection":"đang cập nhật!","rearCamera":"Camera góc rộng: 23 MP, f/2.0, 24mm, 1/2.3\", PDAF","rearVideo":"1080p@30fps, 1080p@60fps","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2700 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 18W"},"features":{"sensors":"Cảm biến gia tốc, Cảm biến tiệm cận, Cảm biến ánh sáng, La bàn, Con quay hồi chuyển, Cảm biến áp kế","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"Loa âm thanh nổi","special":"đang cập nhật!"},"connectivity":{"network":"4G","sim":"Nano-SIM","wifi":"802.11 a/b/g/n/ac","bluetooth":"v4.2, A2DP, aptX, LE","gps":"GPS, GLONASS/ BDS","other":"đang cập nhật!"},"design":{"dimensions":"129 x 65 x 9.5 mm","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"09/2016","variantNote":"Chính hãng"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'official_vn', 'Tham khảo', '2016-09',
  '{"series":"Xperia XZ / Z / Khác","specsSource":[],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-x-compact-vn","canonicalSource":"VioStore","releaseYear":2016,"isNew2026":false}'::jsonb, false, true, 906, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-1-vi', 'Sony Xperia 1 VI', 'Sony', 'Xperia 1', 'Flagship', 'assets/images/phones/sony/sony-xperia-1-mark-vi-mark-6-256gb-nhat-2-sim-11-500x500.png.webp',
  '["6.5 inch OLED 120Hz","Snapdragon 8 Gen 3 • Pin 5000 mAh"]'::jsonb, '[{"storage":"256 GB","price":13290000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, lên được Android 16, nâng cấp tối đa 3 đời Android","chipset":"Snapdragon 8 Gen 3 (4 nm)","cpu":"8 nhân (1x3.3 GHz Cortex-X4 + 3x3.2 GHz Cortex-A720 + 2x3.0 GHz Cortex-A720 + 2x2.3 GHz Cortex-A520)","gpu":"Adreno 750","ram":"12GB","storage":"12GB | 256GB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,5 inch, ~86,5% mặt trước","displayTech":"OLED LTPO, 1 tỷ màu, 120Hz, HDR","resolution":"1080 x 2340 pixel (~396 ppi)","glassProtection":"kính (Gorilla Glass Victus 2)","rearCamera":"48 MP chính, f/1.9, OIS\n12 MP tele, f/2.3, OIS, zoom quang 3,5x\n12 MP góc siêu rộng, f/2.2, 123˚\nỐng kính Zeiss, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@24/30/60/120fps, 1080p@30/60/120fps, HDR, chống rung điện tử","frontCamera":"12 MP, f/2.0\nHDR","frontVideo":"4K@30/60fps, 1080p@30/60fps, chống rung điện tử"},"battery":{"capacity":"5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh có dây 30W\nSạc không dây 15W\nSạc ngược không dây"},"features":{"sensors":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","security":"Vân tay cạnh viền, gia tốc, con quay hồi chuyển, tiệm cận, la bàn, khí áp kế","waterDust":"IP65/IP68","audio":"đang cập nhật!","special":"Ống kính ZEISS T*"},"connectivity":{"network":"4G LTE","sim":"1 Nano-SIM + eSIM hoặc 2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Gorilla Glass Victus 2), mặt sau kính (Gorilla Glass Victus), khung nhôm","releaseDate":"2024","variantNote":"Bản Nhật / Likenew"}}'::jsonb, '[{"name":"Đỏ","hex":"#991B1B","image":"assets/images/phones/sony/sony-xperia-1-mark-vi-mark-6-256gb-nhat-2-sim-11-500x500.png.webp"},{"name":"Đen","hex":"#18181B"},{"name":"Bạc","hex":"#E2E8F0"},{"name":"Xanh rêu","hex":"#3F6212"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / Likenew', '2024',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/sony-xperia-1-mark-6-cu/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-1-vi-vs","canonicalSource":"VioStore","releaseYear":2024,"isNew2026":false}'::jsonb, true, false, 907, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-1-v', 'Sony Xperia 1 V', 'Sony', 'Xperia 1', 'Flagship', 'assets/images/phones/sony/136.png.webp',
  '["6.5 inch OLED 120Hz","Snapdragon 8 Gen 2 • Pin 5000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":11490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, lên được Android 15","chipset":"Snapdragon 8 Gen 2 (4 nm)","cpu":"8 nhân (1x3.2 GHz Cortex-X3 + 2x2.8 GHz Cortex-A715 + 2x2.8 GHz Cortex-A710 + 3x2.0 GHz Cortex-A510)","gpu":"Adreno 740","ram":"12GB","storage":"12GB | 256GB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,5 inch, ~84,2% mặt trước","displayTech":"OLED, 1 tỷ màu, 120Hz, HDR","resolution":"1644 x 3840 pixel (~643 ppi)","glassProtection":"kính (Gorilla Glass Victus 2)","rearCamera":"48 MP chính, f/1.9, OIS\n12 MP tele, f/2.3, OIS, zoom quang 3,5x\n12 MP góc siêu rộng, f/2.2\nỐng kính Zeiss, cảm biến quang phổ màu, đèn flash LED, HDR, panorama","rearVideo":"4K@24/25/30/60/120fps, 1080p@30/60/120fps, HDR","frontCamera":"12 MP, f/2.0","frontVideo":"4K@30/60fps, 1080p@30/60fps, chống rung điện tử"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 30W\nCó sạc không dây\nSạc ngược không dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65/IP68","audio":"đang cập nhật!","special":"Ống kính ZEISS T*"},"connectivity":{"network":"4G LTE","sim":"1 Nano-SIM + eSIM hoặc 2 Nano-SIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính (Gorilla Glass Victus 2), mặt sau kính (Gorilla Glass Victus), khung nhôm","releaseDate":"2023","variantNote":"Bản Nhật / 2 SIM"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0","image":"assets/images/phones/sony/136.png.webp"},{"name":"Đen","hex":"#18181B"},{"name":"Xanh rêu","hex":"#3F6212"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / 2 SIM', '2023',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/sony-xperia-1-mark-v-mark-5-256gb-nhat-2-sim/","https://viostore.vn/sony-xperia-1-mark-v-mark-5-snapdragon-8-gen-2/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-1-v-vs","canonicalSource":"VioStore","releaseYear":2023,"isNew2026":false}'::jsonb, true, false, 908, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-1-iv', 'Sony Xperia 1 IV', 'Sony', 'Xperia 1', 'Flagship', 'assets/images/phones/sony/2-2.png.webp',
  '["6.5 inch OLED 120Hz","Snapdragon 8 Gen 1 • Pin 5000 mAh"]'::jsonb, '[{"storage":"256 GB","price":6990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 12","chipset":"Snapdragon 8 Gen 1","cpu":"8 nhân (1x3 GHz + 3x2.42 GHz + 4x1.8 GHz)","gpu":"Adreno 730","ram":"12GB","storage":"12GB | 256GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,5 inch","displayTech":"OLED, 4K, 120Hz","resolution":"1644 x 3840 pixel","glassProtection":"đang cập nhật!","rearCamera":"12 MP + 12 MP + 12 MP","rearVideo":"đang cập nhật!","frontCamera":"12 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Nano-SIM + eSIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2022","variantNote":"Bản Nhật / 2 SIM"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/2-2.png.webp"},{"name":"Trắng","hex":"#E2E8F0"},{"name":"Tím","hex":"#6D28D9"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / 2 SIM', '2022',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/sony-xperia-1-mark-iv-mark-4-256gb-nhat-2-sim/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-1-iv-vs","canonicalSource":"VioStore","releaseYear":2022,"isNew2026":false}'::jsonb, true, false, 909, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-1-iii', 'Sony Xperia 1 III', 'Sony', 'Xperia 1', 'Cận cao cấp', 'assets/images/phones/sony/sony-xperia-1-ii-600x600-600x600_1665560671_1681805055.jpg.webp',
  '["6.5 inch OLED","Snapdragon 888 • Pin 4500 mAh"]'::jsonb, '[{"storage":"256 GB","price":5690000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 12","chipset":"Snapdragon 888","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"12GB","storage":"12GB | 256GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,5 inch","displayTech":"OLED Ultra HD (4K)","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"12 MP + 12 MP, 12 MP, 0.3 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"4500 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 30W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"1 Nano-SIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2021","variantNote":"Xách tay / 5G"}}'::jsonb, '[{"name":"Tím","hex":"#6D28D9","image":"assets/images/phones/sony/sony-xperia-1-ii-600x600-600x600_1665560671_1681805055.jpg.webp"},{"name":"Đen","hex":"#18181B"},{"name":"Xám","hex":"#64748B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Xách tay / 5G', '2021',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/sony-xperia-1-mark-iii-mark-3-5g-256gb-snapdragon-888/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-1-iii-vs","canonicalSource":"VioStore","releaseYear":2021,"isNew2026":false}'::jsonb, true, false, 910, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-1-ii', 'Sony Xperia 1 II', 'Sony', 'Xperia 1', 'Cổ điển', 'assets/images/phones/sony/sony-xperia-1-ii-600x600-600x600.jpg.webp',
  '["6.5 inch OLED","Snapdragon 865 5G • Pin 4000 mAh"]'::jsonb, '[{"storage":"128 GB","price":3790000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 10, lên được Android 12","chipset":"Snapdragon 865 5G (7 nm)","cpu":"8 nhân (1x2.84 GHz Cortex-A77 + 3x2.42 GHz Cortex-A77 + 4x1.8 GHz Cortex-A55)","gpu":"Adreno 650","ram":"8GB","storage":"8GB | 128GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,5 inch","displayTech":"OLED, Gorilla Glass 6","resolution":"1644 x 3840 pixel","glassProtection":"đang cập nhật!","rearCamera":"12 MP + 12 MP + 12 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"4000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"Vân tay","security":"Vân tay","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2020","variantNote":"Bản Nhật"}}'::jsonb, '[{"name":"Tím","hex":"#6D28D9","image":"assets/images/phones/sony/sony-xperia-1-ii-600x600-600x600.jpg.webp"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật', '2020',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/sony-xperia-1-mark-ii-mark-2-128gb-nhat/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-1-ii-vs","canonicalSource":"VioStore","releaseYear":2020,"isNew2026":false}'::jsonb, true, false, 911, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-1', 'Sony Xperia 1', 'Sony', 'Xperia 1', 'Cổ điển', 'assets/images/phones/sony/dien-thoai-sony-xperia-1.jpg.webp',
  '["6.5 inch","Snapdragon 855 • Pin 3330 mAh"]'::jsonb, '[{"storage":"64 GB","price":2500000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 9","chipset":"Snapdragon 855","cpu":"đang cập nhật!","gpu":"Adreno 640","ram":"6GB","storage":"6GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,5 inch","displayTech":"4K","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"12 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3330 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2019","variantNote":"Bản Nhật"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/dien-thoai-sony-xperia-1.jpg.webp"},{"name":"Xám","hex":"#64748B"},{"name":"Tím","hex":"#6D28D9"},{"name":"Trắng","hex":"#E2E8F0"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật', '2019',
  '{"series":"Xperia 1","specsSource":["https://viostore.vn/sony-xperia-1-64gb-nhat-new-100-fullbox/","https://viostore.vn/sony-xperia-1-likenew-ban-nhat-man-hinh-am/","https://viostore.vn/sony-xperia-1-nhat/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-1-vs","canonicalSource":"VioStore","releaseYear":2019,"isNew2026":false}'::jsonb, true, false, 912, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-5-iii', 'Sony Xperia 5 III', 'Sony', 'Xperia 5', 'Compact', 'assets/images/phones/sony/6-1.png.webp',
  '["6.1 inch","Snapdragon 888 • Pin 4500 mAh"]'::jsonb, '[{"storage":"128 GB","price":4690000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 12","chipset":"Snapdragon 888","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"8GB","storage":"8GB | 128GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,1 inch","displayTech":"Full HD+","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"12 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"4500 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2021","variantNote":"Quốc tế / Nhật"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/6-1.png.webp"},{"name":"Hồng","hex":"#EC4899","image":"assets/images/phones/sony/7-1.png.webp"},{"name":"Xanh lá","hex":"#3F6212"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / Nhật', '2021',
  '{"series":"Xperia 5","specsSource":["https://viostore.vn/sony-xperia-5-mark-iii/","https://viostore.vn/sony-xperia-5-mark-iii-8gb128gb-nhat/","https://viostore.vn/sony-xperia-5-mark-iii-8gb128gb-2-sim-quoc-te-99/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-5-iii-vs","canonicalSource":"VioStore","releaseYear":2021,"isNew2026":false}'::jsonb, true, false, 913, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-5-ii', 'Sony Xperia 5 II', 'Sony', 'Xperia 5', 'Compact', 'assets/images/phones/sony/sony-xperia-5-ii-215020-015023-600x600.jpg.webp',
  '["6.1 inch OLED","Snapdragon 865 5G • Pin 4000 mAh"]'::jsonb, '[{"storage":"128 GB","price":3490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 10, lên được Android 12","chipset":"Snapdragon 865 5G (7 nm)","cpu":"8 nhân (1x2.84 GHz Cortex-A77 + 3x2.42 GHz Cortex-A77 + 4x1.8 GHz Cortex-A55)","gpu":"Adreno 650","ram":"8GB","storage":"8GB | 128GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,1 inch","displayTech":"OLED, Gorilla Glass 6","resolution":"1080 x 2520 pixel","glassProtection":"đang cập nhật!","rearCamera":"12 MP + 12 MP + 12 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"4000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"Vân tay","security":"Vân tay","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2020","variantNote":"Bản Nhật"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/sony-xperia-5-ii-215020-015023-600x600.jpg.webp"},{"name":"Hồng","hex":"#EC4899"},{"name":"Xanh dương","hex":"#2563EB"},{"name":"Xám","hex":"#64748B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật', '2020',
  '{"series":"Xperia 5","specsSource":["https://viostore.vn/sony-xperia-5-mark-ii-mark-2-128gb-nhat/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-5-ii-vs","canonicalSource":"VioStore","releaseYear":2020,"isNew2026":false}'::jsonb, true, false, 914, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-5', 'Sony Xperia 5', 'Sony', 'Xperia 5', 'Compact', 'assets/images/phones/sony/3.jpg.webp',
  '["6.1 inch","Snapdragon 855 • Pin 3140 mAh"]'::jsonb, '[{"storage":"64 GB","price":1890000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 11","chipset":"Snapdragon 855","cpu":"đang cập nhật!","gpu":"Adreno 640","ram":"6GB","storage":"6GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6,1 inch","displayTech":"Full HD+","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"12 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3140 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2019","variantNote":"Quốc tế / Likenew"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/3.jpg.webp"},{"name":"Trắng","hex":"#E2E8F0"},{"name":"Xanh","hex":"#0EA5E9"},{"name":"đỏ","hex":"#991B1B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / Likenew', '2019',
  '{"series":"Xperia 5","specsSource":["https://viostore.vn/sony-xperia-5-64gb/","https://viostore.vn/sony-xperia-5-64gb-new-nobox/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-5-vs","canonicalSource":"VioStore","releaseYear":2019,"isNew2026":false}'::jsonb, true, false, 915, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-10-iv', 'Sony Xperia 10 IV', 'Sony', 'Xperia 10', 'Tầm trung', 'assets/images/phones/sony/xperia_10_mark_3_blue_-_digiphone_9a450ed7cb7f484ab32103233b38c994_master-1080-500x500.jpg.webp',
  '["6 inch OLED","Snapdragon 695 5G • Pin 5000 mAh"]'::jsonb, '[{"storage":"128 GB","price":3490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"đang cập nhật!","chipset":"Snapdragon 695 5G (6 nm)","cpu":"8 nhân (2x2.2 GHz + 6x1.7 GHz) GPU: Adreno 619","gpu":"Adreno 619","ram":"6GB","storage":"6GB | 128GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6 inch","displayTech":"OLED, 1 tỷ màu, HDR, Gorilla Glass Victus, Triluminos display","resolution":"1080 x 2520 pixel","glassProtection":"đang cập nhật!","rearCamera":"12 MP + 8 MP + 8 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh có dây 21W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"1 Nano-SIM + eSIM, hỗ trợ 5G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2022","variantNote":"Bản Nhật / 5G"}}'::jsonb, '[{"name":"Tím","hex":"#6D28D9","image":"assets/images/phones/sony/xperia_10_mark_3_blue_-_digiphone_9a450ed7cb7f484ab32103233b38c994_master-1080-500x500.jpg.webp"},{"name":"Trắng","hex":"#E2E8F0"},{"name":"Đen","hex":"#18181B"},{"name":"Xanh bạc hà","hex":"#E2E8F0"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / 5G', '2022',
  '{"series":"Xperia 10","specsSource":["https://viostore.vn/sony-xperia-10-iv-10-mark-4-5g-128g-nhat/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-10-iv-vs","canonicalSource":"VioStore","releaseYear":2022,"isNew2026":false}'::jsonb, true, false, 916, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz2-premium', 'Sony Xperia XZ2 Premium', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/817LeJvietL._SX569_.jpg.webp',
  '["5.8 inch","Snapdragon 845 • Pin 3540 mAh"]'::jsonb, '[{"storage":"6/64 GB","price":2190000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 9","chipset":"Snapdragon 845","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"6GB","storage":"6GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,8 inch","displayTech":"4K","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"19 MP + 12 MP + 13 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3540 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2018","variantNote":"Quốc tế / Nhật"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0","image":"assets/images/phones/sony/817LeJvietL._SX569_.jpg.webp"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / Nhật', '2018',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz2-premium-quoc-te-2-sim/","https://viostore.vn/sony-xperia-xz2-nhat/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz2-premium-vs","canonicalSource":"VioStore","releaseYear":2018,"isNew2026":false}'::jsonb, true, false, 917, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz-premium', 'Sony Xperia XZ Premium', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/xperia-XZ-Premium-Silver-product-shot-2000x2000-eb3b7f375688f9b33780aed533d4f6eb.png.webp',
  '["5.5 inch","Snapdragon 835 • Pin 3230 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":4390000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 8","chipset":"Snapdragon 835","cpu":"đang cập nhật!","gpu":"Adreno 540","ram":"4GB","storage":"4GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,5 inch","displayTech":"4K","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"19 MP","rearVideo":"đang cập nhật!","frontCamera":"13 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3230 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2017","variantNote":"Quốc tế / 2 SIM"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0","image":"assets/images/phones/sony/xperia-XZ-Premium-Silver-product-shot-2000x2000-eb3b7f375688f9b33780aed533d4f6eb.png.webp"},{"name":"Đỏ","hex":"#991B1B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / 2 SIM', '2017',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz-premium-quoc-te-2-sim-new-fullbox/","https://viostore.vn/sony-xperia-xz-premium-quoc-te-2-sim/","https://viostore.vn/sony-xperia-xz-premium-quoc-te/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz-premium-vs","canonicalSource":"VioStore","releaseYear":2017,"isNew2026":false}'::jsonb, true, false, 918, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-z2', 'Sony Xperia Z2', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/xperia-Z2-1080-500x500.jpg.webp',
  '["5.2 inch IPS LCD","MSM8974AB • Pin 3200 mAh"]'::jsonb, '[{"storage":"3/32 GB","price":1590000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 4.4","chipset":"Qualcomm MSM8974AB","cpu":"2.3 GHz","gpu":"đang cập nhật!","ram":"3GB","storage":"3GB | 32GB\nThẻ nhớ MicroSD tối đa 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,2 inch","displayTech":"IPS LCD, Full HD","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"20,7 MP chính","rearVideo":"đang cập nhật!","frontCamera":"2,2 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3200 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Micro-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Nguyên khối","releaseDate":"2014","variantNote":"Likenew"}}'::jsonb, '[{"name":"Trắng","hex":"#E2E8F0","image":"assets/images/phones/sony/xperia-Z2-1080-500x500.jpg.webp"},{"name":"Tím","hex":"#6D28D9"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Likenew', '2014',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-z2/","https://viostore.vn/sony-xperia-z2-32gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-z2-vs","canonicalSource":"VioStore","releaseYear":2014,"isNew2026":false}'::jsonb, true, false, 919, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-z1-compact', 'Sony Xperia Z1 Compact', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/xperia-z1-compact-gallery-03-1240x840-379a94f1ecf7a07d51b8e1393ed8c189.jpg.webp',
  '["4.3 inch","Snapdragon 800 • Pin 2300 mAh"]'::jsonb, '[{"storage":"2/16 GB","price":2100000,"oldPrice":2500000,"discount":"-16%"}]'::jsonb, '{"config":{"os":"Android 4.3, lên được Android 5.1","chipset":"Snapdragon 800 (28 nm)","cpu":"4 nhân 2.2 GHz Krait 400","gpu":"Adreno 330","ram":"2GB","storage":"2GB | 16GB\nThẻ nhớ MicroSD tối đa 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"4,3 inch","displayTech":"Triluminos","resolution":"720 x 1280 pixel (~342 ppi)","glassProtection":"đang cập nhật!","rearCamera":"20,7 MP, f/2.0\nĐèn flash LED, HDR, panorama","rearVideo":"1080p@30fps, HDR","frontCamera":"2 MP","frontVideo":"1080p@30fps"},"battery":{"capacity":"2300 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"Gia tốc, con quay hồi chuyển, tiệm cận, la bàn","security":"đang cập nhật!","waterDust":"IP58","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Micro-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Mặt trước kính, mặt sau nhựa, khung nhôm","releaseDate":"2014","variantNote":"Likenew"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Likenew', '2014',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-z1-compact/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-z1-compact-vs","canonicalSource":"VioStore","releaseYear":2014,"isNew2026":false}'::jsonb, true, false, 920, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-z', 'Sony Xperia Z', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/z.jpg.webp',
  '["5 inch","Pin 2330 mAh"]'::jsonb, '[{"storage":"2/16 GB","price":1790000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 5","chipset":"đang cập nhật!","cpu":"4 nhân (4x1.5 GHz Krait)","gpu":"đang cập nhật!","ram":"2GB","storage":"2GB | 16GB\nThẻ nhớ MicroSD tối đa 32GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5 inch","displayTech":"TFT, Full HD","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"13 MP","rearVideo":"đang cập nhật!","frontCamera":"2,2 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2330 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Micro-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Nguyên khối","releaseDate":"2013","variantNote":"Likenew"}}'::jsonb, '[{"name":"Đen","hex":"#18181B","image":"assets/images/phones/sony/z.jpg.webp"},{"name":"Tím","hex":"#6D28D9"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Likenew', '2013',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-z/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-z-vs","canonicalSource":"VioStore","releaseYear":2013,"isNew2026":false}'::jsonb, true, false, 921, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-c5-ultra', 'Sony Xperia C5 Ultra', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-c5-ultra-pppp-400x533.png.webp',
  '["6 inch IPS LCD","MediaTek MT6752 • Pin 2930 mAh"]'::jsonb, '[{"storage":"2/16 GB","price":2590000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 5","chipset":"MediaTek MT6752","cpu":"8 nhân","gpu":"đang cập nhật!","ram":"2GB","storage":"2GB | 16GB\nThẻ nhớ MicroSD tối đa 128GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6 inch","displayTech":"IPS LCD, Full HD","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"13 MP","rearVideo":"đang cập nhật!","frontCamera":"13 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2930 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Nano-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Nguyên khối","releaseDate":"2015","variantNote":"Likenew"}}'::jsonb, '[{"name":"Trắng","hex":"#E2E8F0","image":"assets/images/phones/sony/sony-xperia-c5-ultra-pppp-400x533.png.webp"},{"name":"Đen","hex":"#18181B"},{"name":"Xanh bạc hà","hex":"#E2E8F0"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Likenew', '2015',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-c5-ultra-likenew/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-c5-ultra-vs","canonicalSource":"VioStore","releaseYear":2015,"isNew2026":false}'::jsonb, true, false, 922, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz3', 'Sony Xperia XZ3', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xz3.webp',
  '["6 inch","Snapdragon 845"]'::jsonb, '[{"storage":"4/64 GB","price":2190000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 9","chipset":"Snapdragon 845","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"4 GB","storage":"4GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6 inch","displayTech":"Full HD+","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"19 MP","rearVideo":"đang cập nhật!","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"đang cập nhật!","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2018","variantNote":"Bản Nhật / Likenew"}}'::jsonb, '[{"name":"Đen","hex":"#18181B"},{"name":"Xanh lá","hex":"#3F6212"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / Likenew', '2018',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz3/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz3-vs","canonicalSource":"VioStore","releaseYear":2018,"isNew2026":false}'::jsonb, true, false, 923, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz2-compact', 'Sony Xperia XZ2 Compact', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xz2-compact.webp',
  '["5 inch","Snapdragon 845 • Pin 2870 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":1490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 9","chipset":"Snapdragon 845","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"4 GB","storage":"4GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5 inch","displayTech":"Full HD+","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"19 MP chính, f/2.0\nĐèn flash LED","rearVideo":"đang cập nhật!","frontCamera":"5 MP, f/2.2","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2870 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2018","variantNote":"Bản Nhật / Quốc tế"}}'::jsonb, '[{"name":"Xanh lá","hex":"#3F6212"},{"name":"Hồng","hex":"#EC4899"},{"name":"Bạc","hex":"#E2E8F0"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / Quốc tế', '2018',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz2-compact-64gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz2-compact-vs","canonicalSource":"VioStore","releaseYear":2018,"isNew2026":false}'::jsonb, true, false, 924, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz2', 'Sony Xperia XZ2', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xz2.webp',
  '["5.7 inch","Snapdragon 845 • Pin 3180 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":2290000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 9","chipset":"Snapdragon 845","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"4 GB","storage":"4GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,7 inch","displayTech":"Full HD+","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"19 MP","rearVideo":"đang cập nhật!","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3180 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2018","variantNote":"Quốc tế / 2 SIM"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0"},{"name":"Đen","hex":"#18181B"},{"name":"Hồng","hex":"#EC4899"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / 2 SIM', '2018',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz2-quoc-te-2-sim/","https://viostore.vn/sony-xperia-xz2/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz2-vs","canonicalSource":"VioStore","releaseYear":2018,"isNew2026":false}'::jsonb, true, false, 925, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz1-compact', 'Sony Xperia XZ1 Compact', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xz1-compact.webp',
  '["4.6 inch IPS LCD","Snapdragon 835 • Pin 2700 mAh"]'::jsonb, '[{"storage":"4/32 GB","price":1390000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 10","chipset":"Snapdragon 835","cpu":"đang cập nhật!","gpu":"Adreno 540","ram":"4 GB","storage":"4GB | 32GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"4,6 inch","displayTech":"IPS LCD, HD","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"đang cập nhật!","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2700 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Nano-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2017","variantNote":"Bản Nhật / Likenew"}}'::jsonb, '[{"name":"Đen","hex":"#18181B"},{"name":"Xanh dương","hex":"#2563EB"},{"name":"Hồng","hex":"#EC4899"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / Likenew', '2017',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz1-compact-32gb/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz1-compact-vs","canonicalSource":"VioStore","releaseYear":2017,"isNew2026":false}'::jsonb, true, false, 926, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz1', 'Sony Xperia XZ1', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xz1.webp',
  '["5.2 inch","Snapdragon 835 • Pin 2700 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":1790000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 8","chipset":"Snapdragon 835","cpu":"đang cập nhật!","gpu":"Adreno 540","ram":"4 GB","storage":"4GB | 64GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,2 inch","displayTech":"Full HD","resolution":"1080 x 1920 pixel","glassProtection":"đang cập nhật!","rearCamera":"19 MP","rearVideo":"đang cập nhật!","frontCamera":"13 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2700 mAh","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2017","variantNote":"Quốc tế / 2 SIM"}}'::jsonb, '[{"name":"Đen","hex":"#18181B"},{"name":"Hồng","hex":"#EC4899"},{"name":"Đỏ","hex":"#991B1B"},{"name":"Xanh dương","hex":"#2563EB"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / 2 SIM', '2017',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz1-new-100-nobox/","https://viostore.vn/sony-xperia-xz1-quoc-te-2-sim/","https://viostore.vn/sony-xperia-xz1/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz1-vs","canonicalSource":"VioStore","releaseYear":2017,"isNew2026":false}'::jsonb, true, false, 927, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xz', 'Sony Xperia XZ', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xz.webp',
  '["5.2 inch","Snapdragon 820"]'::jsonb, '[{"storage":"3/32 GB","price":1990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 7","chipset":"Snapdragon 820","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"3 GB","storage":"3GB | 32GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,2 inch","displayTech":"đang cập nhật!","resolution":"1080 x 1920 pixel","glassProtection":"đang cập nhật!","rearCamera":"23 MP","rearVideo":"đang cập nhật!","frontCamera":"13 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"đang cập nhật!","chargingPort":"USB Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"2016","variantNote":"Quốc tế / 2 SIM"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0"},{"name":"Xanh dương","hex":"#2563EB"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / 2 SIM', '2016',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xz-2-sim/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xz-vs","canonicalSource":"VioStore","releaseYear":2016,"isNew2026":false}'::jsonb, true, false, 928, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-z5-premium', 'Sony Xperia Z5 Premium', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-z5-premium.webp',
  '["5.5 inch","Snapdragon 810 • Pin 3430 mAh"]'::jsonb, '[{"storage":"3/32 GB","price":3690000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 7","chipset":"Snapdragon 810","cpu":"8 nhân (4x1.5 GHz + 4x2 GHz)","gpu":"Adreno 430","ram":"3 GB","storage":"3GB | 32GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5,5 inch","displayTech":"4K","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"23 MP","rearVideo":"đang cập nhật!","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3430 mAh","chargingPort":"MicroUSB 2.0","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2015","variantNote":"Quốc tế / 2 SIM"}}'::jsonb, '[{"name":"Bạc","hex":"#E2E8F0"},{"name":"Vàng","hex":"#D4AF37"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / 2 SIM', '2015',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-z5-premium-quoc-te-2-sim/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-z5-premium-vs","canonicalSource":"VioStore","releaseYear":2015,"isNew2026":false}'::jsonb, true, false, 929, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-xa-ultra', 'Sony Xperia XA Ultra', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-xa-ultra.webp',
  '["6 inch","Helio P10"]'::jsonb, '[{"storage":"3/32 GB","price":1990000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 5.1","chipset":"Helio P10","cpu":"8 nhân (4x1.5 GHz + 4x2 GHz)","gpu":"Adreno 430","ram":"3 GB","storage":"3GB | 32GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6 inch","displayTech":"đang cập nhật!","resolution":"1080 x 1920 pixel","glassProtection":"đang cập nhật!","rearCamera":"23 MP","rearVideo":"đang cập nhật!","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"đang cập nhật!","chargingPort":"MicroUSB 2.0","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"146 x 72 x 7,3 mm","releaseDate":"2016","variantNote":"Quốc tế / 2 SIM"}}'::jsonb, '[{"name":"Trắng","hex":"#E2E8F0"},{"name":"Vàng chanh","hex":"#D4AF37"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Quốc tế / 2 SIM', '2016',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-xa-ultra-2-sim-quoc-te/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-xa-ultra-vs","canonicalSource":"VioStore","releaseYear":2016,"isNew2026":false}'::jsonb, true, false, 930, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-zr', 'Sony Xperia ZR', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-zr.webp',
  '["4.55 inch","Pin 2300 mAh"]'::jsonb, '[{"storage":"2/32 GB","price":1490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 4.4","chipset":"đang cập nhật!","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"2 GB","storage":"2GB | 32GB\nThẻ nhớ MicroSD tối đa 32GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"4,55 inch","displayTech":"TFT, HD","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"13 MP","rearVideo":"đang cập nhật!","frontCamera":"2,2 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2300 mAh","chargingPort":"MicroUSB 2.0","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Micro-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Nguyên khối","releaseDate":"2013","variantNote":"Docomo / Likenew"}}'::jsonb, '[{"name":"Đen","hex":"#18181B"},{"name":"Hồng","hex":"#EC4899"},{"name":"Trắng","hex":"#E2E8F0"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Docomo / Likenew', '2013',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-zr-docomo/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-zr-vs","canonicalSource":"VioStore","releaseYear":2013,"isNew2026":false}'::jsonb, true, false, 931, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'sony-xperia-zl2-z2a', 'Sony Xperia ZL2 (Z2a)', 'Sony', 'Xperia XZ / Z / Khác', 'Đời cổ', 'assets/images/phones/sony/sony-xperia-zl2-z2a.jpg',
  '["5 inch IPS LCD","Snapdragon 801 • Pin 3000 mAh"]'::jsonb, '[{"storage":"3/32 GB","price":2390000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 4.4","chipset":"Snapdragon 801","cpu":"4 nhân 32-bit, 2.5 GHz","gpu":"đang cập nhật!","ram":"3 GB","storage":"3GB | 32GB\nThẻ nhớ MicroSD tối đa 128GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"5 inch","displayTech":"IPS LCD, Full HD","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"20,7 MP chính","rearVideo":"đang cập nhật!","frontCamera":"0,3 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"3000 mAh","chargingPort":"MicroUSB 2.0","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G LTE","sim":"1 Nano-SIM, hỗ trợ 4G","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Nguyên khối","releaseDate":"2014","variantNote":"Bản Nhật / Likenew"}}'::jsonb, '[{"name":"Trắng","hex":"#E2E8F0"},{"name":"Đen","hex":"#18181B"}]'::jsonb,
  NULL, NULL, 'Tổng hợp', 'cn_domestic', 'Bản Nhật / Likenew', '2014',
  '{"series":"Xperia XZ / Z / Khác","specsSource":["https://viostore.vn/sony-xperia-zl2-z2a-moi-likenew/"],"specsUpdatedAt":"2026-12-26","canonicalKey":"sony-sony-xperia-zl2-z2a-vs","canonicalSource":"VioStore","releaseYear":2014,"isNew2026":false}'::jsonb, true, false, 932, now(), now()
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
  price_source = 'Tổng hợp',
  variant_type = EXCLUDED.variant_type,
  variant_label = EXCLUDED.variant_label,
  release_date = EXCLUDED.release_date,
  meta = COALESCE(public.products.meta, '{}'::jsonb) || EXCLUDED.meta,
  is_published = EXCLUDED.is_published,
  is_legacy = EXCLUDED.is_legacy,
  updated_at = now();

-- Dong bo nguon gia cho TOAN BO bang public.products (moi hang)
UPDATE public.products SET price_source = 'Tổng hợp', updated_at = now() WHERE coalesce(price_source, '') <> 'Tổng hợp';

COMMIT;

-- Kiem chung sau khi chay (luu y: bang public.products khong co cot price rieng, gia nam trong variants->0->>'price'):
SELECT id, name, (variants->0->>'price') AS price, price_source, is_published, image FROM public.products WHERE lower(btrim(brand)) = 'sony' ORDER BY name;
SELECT COUNT(*) AS anh_rong FROM public.products WHERE image IS NULL OR btrim(image) = '';
