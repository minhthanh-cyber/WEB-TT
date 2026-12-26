-- ============================================================================
-- THANH WIND (WEB-TT) — CONSOLIDATED FULL SYNC MIGRATION (2026-12-26)
-- Project Supabase: iwzobythpyrpamrvvgle
-- Gom: 1 REDMAGIC 12 Pro 5G 16GB (FPT Shop) + 17 Vivo cu da sua duoi anh .jpg
--      + 130 Vivo/iQOO moi tu MobileCity = TONG 148 DONG UPSERT
-- KHONG xoa / ghi de cac muc legacy an rieng tren Supabase (vi du Huawei).
-- Schema: day du 22 cot bang public.products.
-- ============================================================================

BEGIN;

INSERT INTO public.products (
  id, name, brand, series, badge, image, highlights, variants, specs, colors,
  rating, sold, price_source, variant_type, variant_label, release_date,
  meta, is_published, is_legacy, sort_order, created_at, updated_at
) VALUES (
  'redmagic-12-pro-5g-16gb', 'REDMAGIC 12 Pro 5G 16GB', 'REDMAGIC', 'REDMAGIC 12 Series', 'Mới 2026', 'assets/images/phones/redmagic/redmagic-12-pro.webp',
  '["6.85 inch AMOLED BOE X11 1.5K 185 Hz • 5000 nits","Snapdragon 8 Elite Extreme Gen 6 • Pin 8400 mAh, sạc 80 W"]'::jsonb, '[{"storage":"16 GB / 512 GB","price":29490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"REDMAGIC OS 12 (nền tảng Android 17)","chipset":"Snapdragon 8 Elite Extreme Gen 6 (2 nm)","cpu":"Oryon 2+6 nhân tối đa 5 GHz (kèm chip chuyên dụng RedCore R5 & G1)","gpu":"Qualcomm Adreno","ram":"16 GB","storage":"512 GB","availableStorage":"đang cập nhật!","externalMemory":"Không hỗ trợ"},"cameraDisplay":{"screenSize":"6.85 inch","displayTech":"AMOLED BOE X11, 100% DCI-P3, Delta E < 1, HDR10, HLG, chứng nhận SGS, tần số quét 185 Hz (lấy mẫu cảm ứng trung bình 500 Hz, tức thời 5.000 Hz), độ sáng 1.900 nits toàn màn hình / 5.000 nits cục bộ","resolution":"2688 × 1216 pixels (1.5K)","glassProtection":"Corning Gorilla Glass GG7i","rearCamera":"Chính 50 MP (OV50J, f/1.89, OIS)\nGóc siêu rộng 50 MP (OV50D40, f/2.2)","rearVideo":"đang cập nhật!","frontCamera":"16 MP (OV16A, f/2.0, ẩn dưới màn hình thế hệ thứ 9)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"8.400 mAh","chargingPort":"USB-C 3.2 Gen 2 (hỗ trợ xuất hình DisplayPort)","chargingTech":"Có dây: tối đa 80 W\nKhông dây: tối đa 80 W\nSạc ngược có dây & không dây, công nghệ tách sạc Charge Separation"},"features":{"sensors":"đang cập nhật!","security":"Vân tay siêu âm 3D dưới màn hình, nhận diện khuôn mặt","waterDust":"IP68, IP69 (quạt tản nhiệt đạt chuẩn IPX8)","audio":"Loa kép 1115E Dolby Atmos","special":"Hệ thống tản nhiệt AquaCore Cooling System 3.0 (tuần hoàn chất lỏng kép, kim loại lỏng 4.0, quạt Turbo Fan 25.500 vòng/phút), 2 phím chơi game Shoulder Trigger 520 Hz, phím Magic Key mở Game Space, đèn RGB mặt lưng, động cơ rung tuyến tính trục X 0815"},"connectivity":{"network":"5G","sim":"2 Nano-SIM (không hỗ trợ eSIM)","wifi":"Wi-Fi 7","bluetooth":"Bluetooth 6.0","gps":"GPS L1 + L5","other":"NFC, DisplayPort qua USB-C"},"design":{"dimensions":"Dài 163.03 mm - Ngang 75.96 mm - Dày 8.55 mm","weight":"223 g","materials":"đang cập nhật!","releaseDate":"12/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Nightfreeze","hex":"#1F2937"},{"name":"Subzero","hex":"#DCE3EA"}]'::jsonb,
  NULL, NULL, 'FPT Shop', 'official_vn', 'Chính hãng', '2026-12',
  '{"series":"REDMAGIC 12 Series","specsSource":["https://fptshop.com.vn/dien-thoai/redmagic-12-pro-16gb"],"specsUpdatedAt":"2026-12-26","canonicalKey":"redmagic-redmagic-12-pro-5g-vn","canonicalSource":"FPT Shop","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 500, now(), now()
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
  'vivo-x500-pro-max', 'Vivo X500 Pro Max 5G', 'Vivo', 'Vivo X', 'Ống kính ZEISS', 'assets/images/phones/vivo/vivo-x500-pro-max-cam-thumb162025.jpg',
  '["6.85 inch AMOLED 2K 144 Hz","Camera ZEISS 50 MP + Tele APO 200 MP"]'::jsonb, '[{"storage":"512 GB","price":43990000,"oldPrice":49990000,"discount":"-12%"},{"storage":"1 TB","price":49990000,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 7","chipset":"MediaTek Dimensity 9600 Pro (2 nm)","cpu":"8 nhân (2 nhân 4.55 GHz, 3 nhân 4.35 GHz & 3 nhân 3.1 GHz)","gpu":"Mali G2-Ultra NX","ram":"12 GB LPDDR5X Ultra","storage":"512 GB / 1 TB UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.85 inch","displayTech":"LTPO AMOLED 2K ZEISS Master Color, 1–144 Hz, phủ 100% DCI-P3, 2000 nits (toàn màn hình) / 4400 nits (cục bộ)","resolution":"1440 × 3168 pixels (507 ppi)","glassProtection":"đang cập nhật!","rearCamera":"Chính 50 MP (1/1.28\", f/1.57, OIS, ZEISS TrueDynamic)\nTele ZEISS APO 200 MP (1/1.4\", f/2.67, tương đương 85 mm)\nGóc siêu rộng 50 MP (f/2.0)","rearVideo":"đang cập nhật!","frontCamera":"50 MP (f/2.0)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-ion 7800 mAh","chargingPort":"USB Type-C (USB 3.2)","chargingTech":"Có dây: 90 W (kèm bộ sạc 90 W)\nKhông dây: 40 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 Nano-SIM","wifi":"Wi-Fi 7, Wi-Fi 6","bluetooth":"6.0","gps":"GPS","other":"NFC, Hồng ngoại (IR), OTG"},"design":{"dimensions":"163.32 × 76.82 × 8.12 mm","weight":"229 g","materials":"Khung kim loại (nhôm vát cạnh), mặt lưng kính, cụm camera kim loại","releaseDate":"10/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Cam","hex":"#E68148"},{"name":"Xám","hex":"#777A80"},{"name":"Trắng","hex":"#F8FAFC"},{"name":"Đen","hex":"#202124"}]'::jsonb,
  5, '49', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-10',
  '{"series":"Vivo X","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-x500-pro-max-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 501, now(), now()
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
  'vivo-x500', 'Vivo X500 5G', 'Vivo', 'Vivo X', 'Ống kính ZEISS', 'assets/images/phones/vivo/vivo-x500-trang-thumb160202.jpg',
  '["6.59 inch AMOLED 1.5K 120 Hz","Camera ZEISS 50 MP OIS + Tele 50 MP"]'::jsonb, '[{"storage":"256 GB","price":30990000,"oldPrice":34990000,"discount":"-11%"},{"storage":"512 GB","price":33990000,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 7","chipset":"MediaTek Dimensity 9600M","cpu":"8 nhân (1 nhân 4.21 GHz, 3 nhân 3.5 GHz & 4 nhân 2.7 GHz)","gpu":"ARM G1-Ultra","ram":"12 GB","storage":"256 GB / 512 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.59 inch","displayTech":"AMOLED 1.5K, 144 Hz, độ sáng tối đa 4000 nits","resolution":"1260 × 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"Chính ZEISS 50 MP (1/1.28\")\nTele ZEISS APO 64 MP (72 mm, zoom quang 3.1x)\nPhụ 50 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"7500 mAh (định mức 7270 mAh)","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W\nKhông dây: Có hỗ trợ (tùy khu vực)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G (n1, n3, n7, n28, n41, n77, n78)","sim":"đang cập nhật!","wifi":"Wi-Fi 6, Wi-Fi 7, Wi-Fi MIMO, Wi-Fi Display","bluetooth":"6.0","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"10/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Trắng","hex":"#F8FAFC"},{"name":"Xám","hex":"#777A80"},{"name":"Đen","hex":"#202124"}]'::jsonb,
  5, '39', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-10',
  '{"series":"Vivo X","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-x500-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 502, now(), now()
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
  'vivo-x300-ultra', 'Vivo X300 Ultra', 'Vivo', 'Vivo X', 'Ống kính ZEISS', 'assets/images/phones/vivo/vivo-x300-ultra-den-thumb.jpg',
  '["6.82 inch LTPO AMOLED 2K 120 Hz","Camera ZEISS 200 MP + 50 MP + 50 MP"]'::jsonb, '[{"storage":"512 GB","price":37990000,"oldPrice":49990000,"discount":"-24%"},{"storage":"1 TB","price":43990000,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"Qualcomm Snapdragon 8 Elite Gen 5 (3 nm)","cpu":"8 nhân (2 nhân 4.6 GHz & 6 nhân 3.62 GHz)","gpu":"Adreno 840","ram":"16 GB","storage":"512 GB / 1 TB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.82 inch","displayTech":"AMOLED 2K ZEISS Master Color, 1–144 Hz, 4500 nits","resolution":"1440 × 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"Chính 200 MP (Sony LYT-901, 1/1.12\", f/1.85)\nTele 200 MP (HP0, f/2.67, 85 mm / 400 mm)\nGóc siêu rộng 50 MP (LYT-818, f/2.0)\nCảm biến màu 5 MP","rearVideo":"4K 120 fps 10-bit Log đa tiêu cự","frontCamera":"50 MP (f/2.45)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"6600 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 100 W\nKhông dây: Có hỗ trợ"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"đang cập nhật!","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"162.98 × 76.81 × 8.19 mm (Đen) / 8.49 mm (Xanh)","weight":"232 g (Đen) / 237 g (Xanh)","materials":"Đen: sợi thủy tinh / Xanh: kính","releaseDate":"04/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#202124"},{"name":"Bạc","hex":"#D1D5DB"}]'::jsonb,
  4.9, '519', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-04',
  '{"series":"Vivo X","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-x300-ultra-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 503, now(), now()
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
  'vivo-x300-pro-5g', 'Vivo X300 Pro 5G', 'Vivo', 'Vivo X', 'Ống kính ZEISS', 'assets/images/phones/vivo/vivo-x300-pro-nau-thumb.jpg',
  '["6.78 inch LTPO AMOLED 1.5K 120 Hz","Camera ZEISS 50 MP + Tele 200 MP"]'::jsonb, '[{"storage":"512 GB","price":29990000,"oldPrice":34990000,"discount":"-14%"}]'::jsonb, '{"config":{"os":"Android 16","chipset":"MediaTek Dimensity 9500","cpu":"8 nhân (1 nhân 4.21 GHz, 3 nhân 3.5 GHz & 4 nhân 2.7 GHz)","gpu":"Mali-G1 Ultra","ram":"16 GB","storage":"512 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.78 inch","displayTech":"LTPO AMOLED, 120 Hz","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"Camera ZEISS 50 MP + Tele ZEISS APO 200 MP","rearVideo":"Dolby Vision 4K 120 fps","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Pin 6500 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W\nKhông dây: 40 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"đang cập nhật!","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Kính 3D nguyên khối","releaseDate":"04/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Nâu","hex":"#94735A"},{"name":"Đen","hex":"#202124"},{"name":"Xanh","hex":"#5D9DB1"}]'::jsonb,
  NULL, NULL, NULL, 'official_vn', 'Chính hãng', '2026-04',
  '{"series":"Vivo X","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-x300-pro-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 504, now(), now()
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
  'vivo-v80', 'Vivo V80 5G', 'Vivo', 'Vivo V', 'Vòng sáng Aura', 'assets/images/phones/vivo/vivo-v80-xanh-tim-thumbai170957.jpg',
  '["6.78 inch AMOLED 144 Hz","Camera ZEISS 50 MP OIS"]'::jsonb, '[{"storage":"128 GB","price":21590000,"oldPrice":23990000,"discount":"-10%"},{"storage":"256 GB","price":22990000,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 7 (Android 17)","chipset":"Qualcomm Snapdragon 7 Gen 4","cpu":"8 nhân (1 nhân 2.8 GHz, 4 nhân 2.4 GHz & 3 nhân 1.8 GHz)","gpu":"Adreno 722","ram":"8 GB (mở rộng RAM ảo 16 GB)","storage":"128 GB / 256 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.59 inch","displayTech":"AMOLED 1.5K, 144 Hz, độ sáng 5000 nits","resolution":"1260 × 2750 pixels","glassProtection":"Schott Xensation Core","rearCamera":"Chính 50 MP & Phụ 50 MP, 8 MP","rearVideo":"4K 2160p@60fps, FullHD 1080p@60fps","frontCamera":"50 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-ion 7200 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W (kèm bộ sạc 90 W)"},"features":{"sensors":"Cảm biến vân tay siêu âm 3D 2.0 dưới màn hình","security":"Vân tay siêu âm 3D 2.0 dưới màn hình","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 Nano-SIM","wifi":"Wi-Fi 2.4 GHz / 5 GHz","bluetooth":"5.4","gps":"đang cập nhật!","other":"NFC, OTG, Hồng ngoại (IR)"},"design":{"dimensions":"157.52 × 74.33 × 7.69 mm","weight":"203 g (tùy phiên bản)","materials":"Khung hợp kim nhôm, mặt lưng kính cường lực","releaseDate":"08/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Xanh Tím","hex":"#7776B8"},{"name":"Đen","hex":"#202124"},{"name":"Trắng","hex":"#F8FAFC"}]'::jsonb,
  5, '1,8k', NULL, 'official_vn', 'Chính hãng', '2026-08',
  '{"series":"Vivo V","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v80-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 505, now(), now()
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
  'vivo-v80-fe', 'Vivo V80 FE', 'Vivo', 'Vivo V', 'Chính hãng', 'assets/images/phones/vivo/vivo-v80-fe-vang-hong-thumbai171034.jpg',
  '["6.77 inch AMOLED 120 Hz","Camera ZEISS 50 MP OIS"]'::jsonb, '[{"storage":"128 GB","price":17090000,"oldPrice":18990000,"discount":"-10%"},{"storage":"256 GB","price":19790000,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 7 (Android 17)","chipset":"MediaTek Dimensity 7400-Turbo","cpu":"8 nhân (4 nhân 2.6 GHz & 4 nhân 2.0 GHz)","gpu":"Mali-G615","ram":"8 GB (mở rộng RAM ảo 16 GB)","storage":"128 GB / 256 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.59 inch","displayTech":"AMOLED 1.5K, 120 Hz, độ sáng 3000 nits","resolution":"1260 × 2750 pixels","glassProtection":"SCHOTT Core","rearCamera":"Chính 50 MP & Phụ 50 MP","rearVideo":"4K 2160p@30fps, FullHD 1080p@60fps","frontCamera":"50 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-ion 7000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W (kèm bộ sạc 90 W)"},"features":{"sensors":"Cảm biến vân tay dưới màn hình","security":"Vân tay dưới màn hình","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 Nano-SIM","wifi":"Wi-Fi 2.4 GHz / 5 GHz","bluetooth":"5.4","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"NFC, OTG, Hồng ngoại (IR)"},"design":{"dimensions":"157.78 × 74.53 × 7.76 mm","weight":"201 g","materials":"Nguyên khối, khung hợp kim nhôm, mặt lưng kính cường lực","releaseDate":"08/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Vàng Hồng","hex":"#D7A77D"},{"name":"Đỏ","hex":"#BB3C3C"},{"name":"Xanh","hex":"#5D9DB1"}]'::jsonb,
  5, '690', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-08',
  '{"series":"Vivo V","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v80-fe-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 506, now(), now()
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
  'vivo-v80-lite-5g', 'Vivo V80 Lite 5G', 'Vivo', 'Vivo V', 'Chính hãng', 'assets/images/phones/vivo/vivo-v80-lite-black-thumbn.jpg',
  '["6.83 inch AMOLED 120 Hz","Camera 50 MP + Selfie 32 MP"]'::jsonb, '[{"storage":"128 GB","price":12290000,"oldPrice":12990000,"discount":"-5%"},{"storage":"256 GB","price":14290000,"discount":"-5%","oldPrice":14990000}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"MediaTek Dimensity 7300e","cpu":"8 nhân (4 nhân 2.5 GHz & 4 nhân 2.0 GHz)","gpu":"Mali-G610","ram":"6 GB","storage":"128 GB / 256 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.83 inch","displayTech":"OLED 1.5K, 120 Hz","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"Camera Sony 50 MP","rearVideo":"đang cập nhật!","frontCamera":"32 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Pin 10000 mAh, sạc 44 W","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 44 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"08/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#202124"},{"name":"Tím","hex":"#8972AA"}]'::jsonb,
  4.9, '22,3k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-08',
  '{"series":"Vivo V","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v80-lite-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 507, now(), now()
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
  'vivo-v70-5g', 'Vivo V70 5G', 'Vivo', 'Vivo V', 'Chính hãng', 'assets/images/phones/vivo/vivo-v70-8gb-256gb-vang-thumb.jpg',
  '["6.59 inch AMOLED 1.5K 120 Hz","Camera ZEISS 50 MP OIS"]'::jsonb, '[{"storage":"256 GB","price":16790000,"oldPrice":17990000,"discount":"-7%"},{"storage":"512 GB","price":18990000,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"Qualcomm Snapdragon 7 Gen 4","cpu":"8 nhân (1 nhân 2.8 GHz, 4 nhân 2.4 GHz & 3 nhân 1.8 GHz)","gpu":"Adreno 722","ram":"8 GB / 12 GB","storage":"256 GB / 512 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.59 inch","displayTech":"AMOLED 1.5K, 120 Hz, độ sáng 5000 nits","resolution":"đang cập nhật!","glassProtection":"Schott Xensation","rearCamera":"50 MP","rearVideo":"4K 2160p@30fps","frontCamera":"50 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"6500 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W"},"features":{"sensors":"Cảm biến vân tay dưới màn hình","security":"Vân tay dưới màn hình","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"đang cập nhật!","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"Dày 7.4 mm (Đen) / 7.59 mm (Xám, Vàng)","weight":"187 g (Đen) / 194 g (Xám, Vàng)","materials":"đang cập nhật!","releaseDate":"02/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Vàng","hex":"#D6B66C"},{"name":"Đen","hex":"#202124"}]'::jsonb,
  5, '5,5k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo V","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v70-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 508, now(), now()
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
  'vivo-v70-fe-5g', 'Vivo V70 FE 5G', 'Vivo', 'Vivo V', 'Chính hãng', 'assets/images/phones/vivo/vivo-v70-fe-8gb-256gb-bac-thumb.jpg',
  '["6.83 inch AMOLED 1.5K 120 Hz","Camera 50 MP OIS"]'::jsonb, '[{"storage":"256 GB","price":12990000,"oldPrice":13990000,"discount":"-7%"}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"MediaTek Dimensity 7360-Turbo","cpu":"8 nhân (4 nhân 2.5 GHz & 4 nhân 2.0 GHz)","gpu":"Mali-G615","ram":"8 GB / 12 GB","storage":"256 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"đang cập nhật!","displayTech":"AMOLED, 120 Hz","resolution":"đang cập nhật!","glassProtection":"Schott Xensation","rearCamera":"Chính AI 200 MP (OIS)\nGóc siêu rộng 120°","rearVideo":"đang cập nhật!","frontCamera":"32 MP HD","frontVideo":"đang cập nhật!"},"battery":{"capacity":"BlueVolt 7000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"đang cập nhật!","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"Dày 7.59 mm","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"02/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Bạc","hex":"#D1D5DB"},{"name":"Xanh","hex":"#5D9DB1"}]'::jsonb,
  4.9, '17,6k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo V","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v70-fe-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 509, now(), now()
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
  'vivo-v60-5g', 'Vivo V60 5G', 'Vivo', 'Vivo V', 'Ống kính ZEISS', 'assets/images/phones/vivo/vivo-v60-5g-tim-thumb.jpg',
  '["6.77 inch Full HD+ AMOLED 120 Hz","Camera ZEISS 50 MP OIS"]'::jsonb, '[{"storage":"256 GB","price":13090000,"oldPrice":15990000,"discount":"-18%"},{"storage":"512 GB","price":16090000,"discount":"-5%","oldPrice":16990000}]'::jsonb, '{"config":{"os":"Android 15","chipset":"Snapdragon 7 Gen 4","cpu":"8 nhân (1 nhân 2.8 GHz, 4 nhân 2.4 GHz & 3 nhân 1.8 GHz)","gpu":"đang cập nhật!","ram":"12 GB","storage":"256 GB / 512 GB","availableStorage":"483 GB (512 GB)","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.77 inch","displayTech":"AMOLED cong 4 cạnh","resolution":"Full HD+","glassProtection":"Diamond Shield Glass","rearCamera":"Hệ thống camera tinh chỉnh cùng ZEISS","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"BlueVolt 6500 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"08/2025","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Tím","hex":"#8972AA"},{"name":"Xanh","hex":"#5D9DB1"}]'::jsonb,
  4.9, '7,2k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2025-08',
  '{"series":"Vivo V","specsSource":["TGDĐ"],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v60-5g-5g-vn","canonicalSource":"TGDĐ","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 510, now(), now()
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
  'vivo-v60-lite-5g', 'Vivo V60 Lite 5G', 'Vivo', 'Vivo V', 'Chính hãng', 'assets/images/phones/vivo/vivo-v60-lite-pink-thumbai.jpg',
  '["6.77 inch Full HD+ AMOLED 120 Hz","Camera 50 MP"]'::jsonb, '[{"storage":"256 GB","price":7770000,"oldPrice":10490000,"discount":"-25%"},{"storage":"512 GB","price":10890000,"discount":"-16%","oldPrice":12990000}]'::jsonb, '{"config":{"os":"Android 15","chipset":"MediaTek Dimensity 7360-Turbo","cpu":"8 nhân (4 nhân 2.5 GHz & 4 nhân 2.0 GHz)","gpu":"đang cập nhật!","ram":"8 GB / 12 GB","storage":"256 GB / 512 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.77 inch","displayTech":"AMOLED, 120 Hz, 3000 nits, Netflix HDR, Amazon Prime Video HDR","resolution":"Full HD+","glassProtection":"đang cập nhật!","rearCamera":"50 MP (Sony IMX882) + đèn Vòng Sáng Aura AI","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"6.500 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 90 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"08/2025","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Hồng","hex":"#E7B8C0"},{"name":"Đen","hex":"#202124"}]'::jsonb,
  4.9, '43,7k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2025-08',
  '{"series":"Vivo V","specsSource":["TGDĐ"],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-v60-lite-5g-5g-vn","canonicalSource":"TGDĐ","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 511, now(), now()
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
  'vivo-y39-5g', 'Vivo Y39 5G', 'Vivo', 'Vivo Y', 'Chính hãng', 'assets/images/phones/vivo/vivo-y39-5g-xanh-thumb.jpg',
  '["6.68 inch HD+ 120 Hz","Snapdragon 4 Gen 2 5G"]'::jsonb, '[{"storage":"128 GB","price":5790000,"oldPrice":7360000,"discount":"-21%"},{"storage":"256 GB","price":7590000,"discount":""}]'::jsonb, '{"config":{"os":"Android 15","chipset":"Qualcomm Snapdragon 4 Gen 2 (4 nm)","cpu":"8 nhân (2 nhân 2.2 GHz & 6 nhân 1.95 GHz)","gpu":"Adreno 610","ram":"8 GB (+8 GB RAM ảo)","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.68 inch","displayTech":"6.68 inch HD+ 120 Hz","resolution":"HD+","glassProtection":"Schott Xensation α","rearCamera":"Camera 50 MP","rearVideo":"đang cập nhật!","frontCamera":"đang cập nhật!","frontVideo":"đang cập nhật!"},"battery":{"capacity":"6.500 mAh (BlueVolt)","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 44 W"},"features":{"sensors":"đang cập nhật!","security":"Vân tay cạnh viền, mở khóa khuôn mặt","waterDust":"IP64","audio":"đang cập nhật!","special":"Chứng nhận chống rơi quân đội MIL-STD-810H"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"Dày ~8.09 mm","weight":"205 g","materials":"đang cập nhật!","releaseDate":"03/2025","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Xanh","hex":"#5D9DB1"},{"name":"Tím","hex":"#8972AA"}]'::jsonb,
  4.9, '37,3k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2025-03',
  '{"series":"Vivo Y","specsSource":["TGDĐ"],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-y39-5g-5g-vn","canonicalSource":"TGDĐ","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 512, now(), now()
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
  'vivo-y32-5g', 'Vivo Y32 5G', 'Vivo', 'Vivo Y', 'Chính hãng', 'assets/images/phones/vivo/vivo-y32-den-thumb-600x600132019.jpg',
  '["6.87 inch HD+ 120 Hz IP69","Snapdragon 4 Gen 2 (4 nm)"]'::jsonb, '[{"storage":"128 GB","price":9490000,"oldPrice":9990000,"discount":"-5%"}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"Snapdragon 4 Gen 2 (4 nm)","cpu":"8 nhân (2 nhân 2.2 GHz & 6 nhân 1.95 GHz)","gpu":"Adreno 613","ram":"4 GB / 6 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"MicroSD, tối đa 2 TB"},"cameraDisplay":{"screenSize":"6.87 inch","displayTech":"IPS LCD, 120 Hz, 1300 nits","resolution":"HD+ (720 × 1592 pixels)","glassProtection":"Kính cường lực Panda 1711","rearCamera":"Chính 50 MP\nPhụ 2 MP","rearVideo":"HD 720p@30fps, FullHD 1080p@30fps","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-ion 8000 mAh","chargingPort":"USB Type-C","chargingTech":"Có dây: 44 W (kèm bộ sạc 44 W)"},"features":{"sensors":"đang cập nhật!","security":"Vân tay cạnh viền","waterDust":"IP68, IP69","audio":"Loa kép chuẩn Hi-Res","special":"Độ bền chuẩn quân đội MIL-STD-810H, Xóa vật thể AI, Ghi âm & chuyển văn bản AI, Thoát nước đẩy bụi một chạm"},"connectivity":{"network":"5G","sim":"2 Nano-SIM","wifi":"Dual-band (2.4 GHz / 5 GHz)","bluetooth":"5.1","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"NFC, OTG"},"design":{"dimensions":"169.55 × 79.2 × 8.69 mm (Đen) / 8.79 mm (Vàng)","weight":"229 g (Đen) / 230 g (Vàng)","materials":"Nguyên khối, khung & mặt lưng Polymer","releaseDate":"12/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#202124"},{"name":"Vàng","hex":"#D6B66C"}]'::jsonb,
  5, '101', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo Y","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-y32-5g-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 513, now(), now()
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
  'vivo-y32', 'Vivo Y32', 'Vivo', 'Vivo Y', 'Chính hãng', 'assets/images/phones/vivo/vivo-y32-do-thumb-600x600132017.jpg',
  '["6.87 inch HD+ 120 Hz IP69","Unisoc T7300 (6 nm)"]'::jsonb, '[{"storage":"128 GB","price":6300000,"oldPrice":6990000,"discount":"-10%"}]'::jsonb, '{"config":{"os":"đang cập nhật!","chipset":"Unisoc T7300 (6 nm)","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"4 GB / 6 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"MicroSD, tối đa 2 TB"},"cameraDisplay":{"screenSize":"6.87 inch","displayTech":"IPS LCD, 120 Hz, 1300 nits","resolution":"HD+","glassProtection":"đang cập nhật!","rearCamera":"Chính 50 MP\nPhụ 2 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"8000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 44 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68, IP69","audio":"đang cập nhật!","special":"Độ bền chuẩn quân đội MIL-STD-810H"},"connectivity":{"network":"4G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"5.4","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"02/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đỏ","hex":"#BB3C3C"},{"name":"Vàng","hex":"#D6B66C"}]'::jsonb,
  5, '112', NULL, 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo Y","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-y32-5g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 514, now(), now()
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
  'vivo-y11d', 'Vivo Y11d', 'Vivo', 'Vivo Y', 'Chính hãng', 'assets/images/phones/vivo/vivo-y11d-den-thumb.jpg',
  '["6.74 inch HD+ 90 Hz","Helio G85"]'::jsonb, '[{"storage":"128 GB","price":7190000,"oldPrice":7990000,"discount":"-10%"}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"Unisoc T7225","cpu":"8 nhân (2 nhân 1.8 GHz & 6 nhân 1.8 GHz)","gpu":"đang cập nhật!","ram":"4 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"MicroSD, tối đa 2 TB"},"cameraDisplay":{"screenSize":"6.74 inch","displayTech":"LCD, 120 Hz, 1200 nits","resolution":"HD+ (720 × 1600 pixels)","glassProtection":"đang cập nhật!","rearCamera":"Chính 50 MP (f/1.8)\nPhụ 0.08 MP (f/3.0)","rearVideo":"đang cập nhật!","frontCamera":"5 MP (f/2.2)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"6500 mAh","chargingPort":"đang cập nhật!","chargingTech":"Có dây: 44 W FlashCharge\nSạc ngược: 6 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65","audio":"Hệ thống âm thanh lớn","special":"Chứng nhận rơi vỡ SGS 5 sao, đèn pin siêu sáng"},"connectivity":{"network":"đang cập nhật!","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"167.4 × 77.1 × 8.39 mm","weight":"209 g","materials":"đang cập nhật!","releaseDate":"02/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#202124"},{"name":"Xanh","hex":"#5D9DB1"}]'::jsonb,
  5, '25,2k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo Y","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-y11d-4g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 515, now(), now()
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
  'vivo-y05', 'Vivo Y05', 'Vivo', 'Vivo Y', 'Chính hãng', 'assets/images/phones/vivo/vivo-y05-xanh-den-thumb.jpg',
  '["6.74 inch HD+ 90 Hz","Unisoc T612"]'::jsonb, '[{"storage":"64 GB","price":4790000,"discount":"-4%","oldPrice":4990000},{"storage":"128 GB","price":5590000,"discount":"-7%","oldPrice":5990000}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"Unisoc T7225","cpu":"8 nhân (2 nhân 1.8 GHz & 6 nhân 1.8 GHz)","gpu":"Mali-G57","ram":"4 GB","storage":"64 GB / 128 GB","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.74 inch","displayTech":"Sunlight LCD, 120 Hz, 1200 nits","resolution":"HD+ (1600 × 720 pixels)","glassProtection":"đang cập nhật!","rearCamera":"8 MP (f/2.0), đèn Flash","rearVideo":"đang cập nhật!","frontCamera":"5 MP (f/2.2)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"BlueVolt 6500 mAh (định mức 6355 mAh)","chargingPort":"USB Type-C","chargingTech":"Có dây: 15 W\nSạc ngược: 6 W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP65","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"5.2","gps":"đang cập nhật!","other":"NFC, OTG"},"design":{"dimensions":"167.4 × 77.1 × 8.39 mm","weight":"209 g","materials":"đang cập nhật!","releaseDate":"02/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Xanh Đen","hex":"#334155"},{"name":"Bạc","hex":"#D1D5DB"}]'::jsonb,
  4.9, '105,1k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo Y","specsSource":["TGDĐ"],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-y05-4g-vn","canonicalSource":"TGDĐ","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 516, now(), now()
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
  'vivo-y05e', 'Vivo Y05e', 'Vivo', 'Vivo Y', 'Chính hãng', 'assets/images/phones/vivo/vivo-y05e-den-thumb.jpg',
  '["6.74 inch HD+ 90 Hz","Camera 13 MP AI"]'::jsonb, '[{"storage":"64 GB","price":4290000,"oldPrice":4490000,"discount":"-4%"}]'::jsonb, '{"config":{"os":"OriginOS 6","chipset":"Unisoc T7225","cpu":"8 nhân (2 nhân 1.8 GHz & 6 nhân 1.8 GHz)","gpu":"Mali-G57","ram":"4 GB","storage":"64 GB","availableStorage":"đang cập nhật!","externalMemory":"MicroSD"},"cameraDisplay":{"screenSize":"6.74 inch","displayTech":"LCD, 90 Hz","resolution":"HD+ (720 × 1600 pixels)","glassProtection":"đang cập nhật!","rearCamera":"8 MP","rearVideo":"đang cập nhật!","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5150 mAh","chargingPort":"USB Type-C","chargingTech":"Có dây: 15 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"4G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"02/2026","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#202124"},{"name":"Xanh","hex":"#5D9DB1"}]'::jsonb,
  5, '9,4k', 'Thế Giới Di Động', 'official_vn', 'Chính hãng', '2026-02',
  '{"series":"Vivo Y","specsSource":[],"specsUpdatedAt":"2026-12-21","canonicalKey":"vivo-vivo-y05e-4g-vn","canonicalSource":"","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 517, now(), now()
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
  'vivo-iqoo-z11x', 'Vivo iQOO Z11x', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-z11x-trang.jpg',
  '["6.76 inches • IPS LCD, 120Hz, 1200 nits (HBM)","MediaTek Dimensity 7400 • Pin Si/C Li-Ion 7200 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":6450000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7450000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":8450000,"oldPrice":null,"discount":""},{"storage":"8/512 GB","price":8450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":9450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 7400 (4 nm)","cpu":"4x2.6 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB","storage":"256-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.76 inches","displayTech":"IPS LCD, 120Hz, 1200 nits (HBM)\n6.76 inches, Full HD+ (1080 x 2344 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~382 ppi","resolution":"1080 x 2344 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), 1/2.93\", PDAF\n2 MP (depth)","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS","frontCamera":"8 MP, f/2.1 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 7200 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 44W\nHỗ trợ sạc ngược"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP68/IP69","audio":"Không","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"Hồng ngoại, NFC"},"design":{"dimensions":"166.6 x 78.4 x 8.4 mm","weight":"219 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#F1F2F3"},{"name":"Xanh","hex":"#D6E8E2"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z11x-pin-7-200mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z11x-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 518, now(), now()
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
  'vivo-iqoo-z11-turbo', 'Vivo iQOO Z11 Turbo', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-z11-turbo-0-7.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5","Qualcomm Snapdragon 8 Gen 5 • Pin Si/C Li-Ion 7600 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":11250000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":13150000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":14250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Qualcomm Snapdragon 8 Gen 5","cpu":"2x3.8 GHz Oryon V3 Phoenix L\n6x3.32 GHz Oryon V3 Phoenix M","gpu":"Adreno 829","ram":"12GB-16GB","storage":"256-512GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5000 nits (peak)\n6.59 inches, 1.5K (1260x2750 pixels)\nTỷ lệ 20:9\nAlways-on display","resolution":"1260x2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"200 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"32 MP, f/2.2 (góc rộng)","frontVideo":"4K@30fps"},"battery":{"capacity":"Si/C Li-Ion 7600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 100W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP66/IP68/IP69/IP69","audio":"Không","special":"LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5.0","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC"},"design":{"dimensions":"157,61mm×74,42mm×7,9 mm","weight":"202 g","materials":"Khung viền nhôm phẳng, Mặt lưng phẳng bằng kính hoặc nhựa gia cố sợi","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#D2DEF6"},{"name":"Hồng","hex":"#F0E9ED"},{"name":"Trắng","hex":"#EEEEF0"},{"name":"Đen","hex":"#393A3E"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z11-turbo-pin-khung.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z11-turbo-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 519, now(), now()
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
  'vivo-iqoo-neo-12', 'Vivo iQOO Neo 12', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-neo-12-da-sac.jpg',
  '["6.83 inches • AMOLED, 1 tỷ màu, 185Hz, HDR, 1000 nits (typ), 2","Qualcomm SM8850-AC Snapdragon 8 Elite Gen  • Pin Si/C Li-Ion 9000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":14250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":16250000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":17250000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":18250000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":19250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM8850-AC Snapdragon 8 Elite Gen 5 (3 nm)","cpu":"2x4.6 GHz Oryon V3 Phoenix L\n6x3.62 GHz Oryon V3 Phoenix M","gpu":"Adreno 840","ram":"12GB-16GB, LPDDR5X Ultra","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.83 inches","displayTech":"AMOLED, 1 tỷ màu, 185Hz, HDR, 1000 nits (typ), 2200 nits (HBM)\n6.83 inches, 2K (1440 x 3200 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~514 ppi","resolution":"1440 x 3200 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 9000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 100W, 44W UFCS, 55W PPS\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.42 x 75.89 x 8.50mm (Xanh dương, Đen)\n163.42 x 75.89 x 8.67mm (Xám)","weight":"226 g (Xanh dương)\n225 g (Đen)\n229 g (Xám)","materials":"Khung hợp kim nhôm phẳng, Mặt lưng sợi thủy tinh phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xám","hex":"#9CA3A8"},{"name":"Xanh dương","hex":"#D8EBF3"},{"name":"Đen","hex":"#505256"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-12-pin-khung.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-12-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 520, now(), now()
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
  'vivo-iqoo-15', 'Vivo iQOO 15', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-15-trang.jpg',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, Dolby ","Qualcomm SM8850-AC Snapdragon 8 Elite Gen  • Pin Si/C Li-Ion 7000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":16250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":16950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":18050000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":19750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6\nHỗ trợ cập nhật 4 bản Android chính","chipset":"Qualcomm SM8850-AC Snapdragon 8 Elite Gen 5 (3 nm)","cpu":"2x4.6 GHz Oryon V3 Phoenix L\n6x3.62 GHz Oryon V3 Phoenix M","gpu":"Adreno 840","ram":"12-16GB, LPDDR5X Ultra (4 kênh)\nLPDDR5X Ultra Pro (4 kênh) cho bản 16GB-1TB","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, Dolby Vision, HDR10+, HDR Vivid, 1000 nits (typ), 2600 nits (HBM), 6000 nits (peak)\n6.85 inches, 2K (1440 x 3168 pixels)\nMật độ điểm ảnh ~508 ppi","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), 1/1.56\", 1.0µm, PDAF, OIS\n50 MP, f/2.7 (tele tiềm vọng), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n50 MP, f/2.1, 15mm (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"8K@30fps, 4K@24/30/60fps, 1080p@30/60/120/240fps, gyro-EIS","frontCamera":"32 MP, f/2.2, 21mm (góc rộng), HDR","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 7000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W, PPS\nSạc không dây 40W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio\nSnapdragon Sound","special":"Cảm biến quang phổ màu, Dual-LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"6.0, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS (G1), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, hồng ngoại, OTG"},"design":{"dimensions":"163.7 x 76.8 x 8.10 mm (Đen)\n163.7 x 76.8 x 8.17 mm (Trắng, Xanh lá)\n163.7 x 76.8 x 8.28 mm (mặt lưng đổi màu)","weight":"215 g (Đen)\n220 g (Trắng, Xanh lá)\n221 g (mặt lưng đổi màu)","materials":"Khung kim loại phẳng, Mặt lưng phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#FFFFFF"},{"name":"Đen","hex":"#1D1B1B"},{"name":"Đổi màu","hex":"#CFCFCD"},{"name":"Xanh lá","hex":"#D6DDB0"},{"name":"Xanh dương","hex":"#3A4471"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-15-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-15-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 521, now(), now()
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
  'vivo-iqoo-16', 'Vivo iQOO 16', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-16-da-sac.jpg',
  '["6.85 inches • AMOLED, 1 tỷ màu, 165Hz, 3300Hz PWM, Dolby Visio","Qualcomm SM8975 Snapdragon 8 Elite Extreme • Pin Si/C Li-Ion 8400 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":21650000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":24650000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":25650000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":27650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM8975 Snapdragon 8 Elite Extreme Gen 6 (2 nm)","cpu":"2x5.01 GHz Prime\n3x4.03 GHz Performance\n3x3.74 GHz Performance","gpu":"Adreno 850","ram":"12-16GB, LPDDR5X Ultra 4 kênh","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.85 inches","displayTech":"AMOLED, 1 tỷ màu, 165Hz, 3300Hz PWM, Dolby Vision, HDR10+, HDR Vivid, 2800 nits (HBM), 10.000 nits\n6.85 inches, 2K (1440 x 3168 pixels)\nMật độ điểm ảnh ~508 ppi","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.7 (góc rộng), 1/1.3\", PDAF, OIS\n50 MP, f/2.7, 85mm (tele tiềm vọng), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n50 MP, f/2.1, 15mm (góc siêu rộng), 1/2.75\", 0.64µm, AF","rearVideo":"8K@30fps, 4K@24/30/60fps, 1080p@30/60/120/240fps, gyro-EIS","frontCamera":"32 MP, f/2.2, 21mm (góc rộng), 1/3.1\", 0.7µm","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 8400 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W, PPS, PD\nSạc không dây 40W\nHỗ trợ sạc nhánh Bypass"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio\nSnapdragon Sound","special":"Cảm biến quang phổ màu, Dual-LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano (Trung Quốc)\n2 SIM Nano + 2 eSIM (Quốc tế - tối đa chỉ dùng được 2 thuê bao cùng lúc)","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"5.4/6.0, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS (G1), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, hồng ngoại, OTG"},"design":{"dimensions":"163.75 x 76.9 x 8.30 mm (Xanh đậm)\n163.75 x 76.9 x 8.40 mm (Bạc)\n163.75 x 76.9 x 8.55 mm (Đa sắc)","weight":"222.5 g (Xanh đậm)\n227.9 g (Bạc)\n229.8 g (Đa sắc)","materials":"Khung kim loại phẳng, Mặt lưng sợi thủy tinh/kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh đậm","hex":"#403E53"},{"name":"Đa sắc","hex":"#C2C0BC"},{"name":"Bạc","hex":"#D9D9D8"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-16-chip-gen6.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-16-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 522, now(), now()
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
  'vivo-y04-chinh-hang', 'Vivo Y04 Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y04-chinh-hang-vang-titan.jpg.webp',
  '["6.74 inches • IPS LCD, 90Hz, 570 nits (HBM)","Unisoc T7225 • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":2250000,"oldPrice":null,"discount":""},{"storage":"4/128 GB","price":2750000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":3250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Unisoc T7225 (12 nm)","cpu":"2x2.0 GHz Cortex-A75\n6x1.8 GHz Cortex-A55","gpu":"Mali-G52 MP1","ram":"4-6GB","storage":"64-128GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.74 inches","displayTech":"IPS LCD, 90Hz, 570 nits (HBM)\n6.74 inches, HD+ (720 x 1600 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~260 ppi","resolution":"720 x 1600 pixels","glassProtection":"đang cập nhật!","rearCamera":"13 MP, f/2.2 (góc rộng), PDAF\n0.08 MP, f/3.0 (phụ)","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.2 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"3.5 mm\nLoa kép stereo","special":"LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.2, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"FM radio"},"design":{"dimensions":"167.3 x 77 x 8.2 mm","weight":"199 g","materials":"khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Vàng titan","hex":"#CFBFB4"},{"name":"Xanh Phỉ Thúy","hex":"#132E32"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y04-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y04-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 523, now(), now()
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
  'vivo-y19s-pro-chinh-hang', 'Vivo Y19s Pro Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y19s-pro-bac-cuc-quang.jpg.webp',
  '["6.68 inches • IPS LCD, 90Hz, 1000 nits (HBM)","Unisoc Tiger T612 • Pin 6000mAh"]'::jsonb, '[{"storage":"6/128 GB","price":3950000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":4950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15","chipset":"Unisoc Tiger T612 (12 nm)","cpu":"2x1.8 GHz Cortex-A75\n6x1.8 GHz Cortex-A55","gpu":"Mali-G57","ram":"4-8GB, LPDDR4X","storage":"128GB, eMMC 5.1","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.68 inches","displayTech":"IPS LCD, 90Hz, 1000 nits (HBM)\n6.68 inches, HD+ (720 x 1608 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~264ppi","resolution":"720 x 1608 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF\n0.08 MP, f/3.0 (ống kính phụ)","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.2","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nSạc kèm theo máy 44 W"},"features":{"sensors":"đang cập nhật!","security":"Vân tay cạnh bên","waterDust":"IP64","audio":"3.5 mm\nLoa kép","special":"Ring-LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band (2.4GHz / 5GHz), Wi-Fi hotspot","bluetooth":"5.2, A2DP, LE","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"NFC, FM radio"},"design":{"dimensions":"165.75 × 76.10 × 8.10 mm","weight":"200 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Xanh Bǎng Giá","hex":"#C4DCE6"},{"name":"Bạc Cực Quang","hex":"#EBEFF4"},{"name":"Đen Kim Cương","hex":"#202534"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y19s-pro-chinh-hang-pin-6000mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y19s-pro-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 524, now(), now()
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
  'vivo-y21d-chinh-hang', 'Vivo Y21d Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y21d-chinh-hang-0-1.jpg',
  '["6.68 inches • IPS LCD, 120Hz, 1000 nits (HBM)","Unisoc T7225 8 nhân • Pin Li-ion 6500mAh"]'::jsonb, '[{"storage":"4/128 GB","price":4625000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":5125000,"oldPrice":null,"discount":""},{"storage":"6/256 GB","price":5470000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15","chipset":"Unisoc T7225 8 nhân","cpu":"2x 1.8GHz Cortex-A76\n6x 1.8GHz Cortex-A55","gpu":"ARM Mali G52MP1","ram":"4-6GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.68 inches","displayTech":"IPS LCD, 120Hz, 1000 nits (HBM)\n6.68 inches, HD+ (720 x 1608 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~264 ppi","resolution":"720 x 1608 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\nKèm camera phụ","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.0 (góc rộng)","frontVideo":"720p@30fps"},"battery":{"capacity":"Li-ion 6500mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 44W, sạc 100% trong 92 phút"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP68/IP69","audio":"Không","special":"Ring-LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.0, A2DP, LE","gps":"QZSS\nGPS\nGLONASS\nGALILEO\nBEIDOU","other":"NFC"},"design":{"dimensions":"166.14 x 77.01 8.39 mm","weight":"209 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Tím","hex":"#E7CBED"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2026',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y21d-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y21d-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 525, now(), now()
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
  'vivo-iqoo-z10x-5g', 'Vivo iQOO Z10x 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z10x-xanh.jpg.webp',
  '["6.72 inches • IPS LCD, 120Hz, 1050 nits (HBM)","MediaTek Dimensity 7300 • Pin Li-Ion 6500mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5850000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":6750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 7300 (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.72 inches","displayTech":"IPS LCD, 120Hz, 1050 nits (HBM)\n6.72 inches, Full HD+ (1080 x 2408 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~393 ppi","resolution":"1080 x 2408 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (depth)","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"8 MP, f/2.05 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 6500mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nHỗ trợ sạc ngược"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép","bluetooth":"5.4, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Hồng ngoại"},"design":{"dimensions":"165.7 x 76.3 x 8.1 mm","weight":"204 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#8EC3C4"},{"name":"Titan","hex":"#AFACA9"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10x-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10x-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 526, now(), now()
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
  'vivo-y78-5g', 'Vivo Y78 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y78-t1-xanh.jpg.webp',
  '["6.64 inches • IPS LCD","Mediatek Dimensity 6020 • Pin Li-Po 5000mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6688000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Mediatek Dimensity 6020 (7 nm)","cpu":"2x 2.2 GHz Cortex-A76\n6x 2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"12GB, LPDDR4X","storage":"256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nTỷ lệ 19.9:9, mật độ điểm ảnh ~395 ppi","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), AF, zoom kỹ thuật số 10x\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p, 720p","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p, 720p"},"battery":{"capacity":"Li-Po 5000mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Có","bluetooth":"5.1, LE, aptX HD","gps":"GPS, GLONASS\nGalileo: E1, QZSS: L1","other":"Có"},"design":{"dimensions":"164.06 x 76.17 x 8.07 mm (Vàng và Xanh)\n164.06 x 76.17 x 7.98 mm (Đen)","weight":"190 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa với các họa tiết đặc trưng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng","hex":"#F2D5BE"},{"name":"Xanh","hex":"#BDDECE"},{"name":"Đen","hex":"#464C55"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y78-t1-5g-dimensity-6020.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y78-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 527, now(), now()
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
  'vivo-iqoo-z9-turbo-endurance-edition', 'Vivo iQOO Z9 Turbo Endurance Edition', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9-turbo-pin-6400mah-xanh-duong.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)","Qualcomm SM8635 Snapdragon 8s Gen 3 • Pin Si/C 6400mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6750000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":7450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7800000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":8500000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8635 Snapdragon 8s Gen 3 (4 nm)","cpu":"1x3.0 GHz Cortex-X4\n4x2.8 GHz Cortex-A720\n3x2.0 GHz Cortex-A520","gpu":"Adreno 735","ram":"12-16GB, LPDDR5X","storage":"256-512GB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C 6400mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc ngược 7.5W (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, WLAN 2.4G, WLAN 5.1G","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS (L1+L5), GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8.0 mm","weight":"196 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh dương","hex":"#5485E8"},{"name":"Trắng","hex":"#E8E9ED"},{"name":"Đen","hex":"#232325"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9-turbo-endurance-edition.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9-turbo-endurance-edition-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 528, now(), now()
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
  'vivo-y31d-chinh-hang', 'Vivo Y31d Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y31d-chinh-hang-11.jpg',
  '["6.75 inches • IPS LCD, 120Hz, 1250 nits (HBM)","Snapdragon 6s 4G Gen 2 • Pin Li-ion 7200mAh"]'::jsonb, '[{"storage":"6/128 GB","price":7120000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":7750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Snapdragon 6s 4G Gen 2 (6 nm)","cpu":"2x 1.9GHz Cortex-A73\n6x 1.8GHz Cortex-A53","gpu":"Adreno","ram":"6-8GB","storage":"128GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.75 inches","displayTech":"IPS LCD, 120Hz, 1250 nits (HBM)\n6.75 inches, HD+ (720 x 1570 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~264 ppi","resolution":"720 x 1570 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\nKèm camera phụ","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-ion 7200mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 44W, sạc 100% trong 92 phút"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP68/IP69","audio":"Không","special":"Ring-LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.0, A2DP, LE","gps":"QZSS\nGPS\nGLONASS\nGALILEO\nBEIDOU","other":"NFC"},"design":{"dimensions":"166.6 x 78.4 x 8.4 mm","weight":"219 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Trắng","hex":"#E9F2EC"},{"name":"Đen","hex":"#51525F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2026',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y31d-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y31d-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 529, now(), now()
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
  'vivo-iqoo-z11', 'Vivo iQOO Z11', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-z11-001.jpg',
  '["6.83 inches • AMOLED, 1 tỷ màu, 165Hz, HDR, 2000 nits (HBM), 5","MediaTek Dimensity 8500 • Pin 9020 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":8750000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":9850000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":10950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":11750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":13250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 8500 (4 nm)","cpu":"1x3.4 GHz Cortex-A725\n3x3.2 GHz Cortex-A725\n4x2.2 GHz Cortex-A725","gpu":"Mali-G720 MC8","ram":"8-12GB","storage":"256-512GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.83 inches","displayTech":"AMOLED, 1 tỷ màu, 165Hz, HDR, 2000 nits (HBM), 5000 nits (peak)\n6.83 inches, 1.5K (1260 x 2800 pixels)\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n2 MP, f/2.4 (depth)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng), 1/3.0\", 1.0µm","frontVideo":"1080p@30fps, gyro-EIS"},"battery":{"capacity":"9020 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Type-C\nLoa kép","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 76.1 x 8.3 mm","weight":"216.5 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#FFFFFF"},{"name":"Xanh","hex":"#CDDFF4"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z11-pin-9020mAh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z11-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 530, now(), now()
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
  'vivo-iqoo-z10-turbo', 'Vivo iQOO Z10 Turbo', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z10-turbo-sac-mac.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 2000 nits (HBM), 4","MediaTek Dimensity 8400 • Pin Si/C Li-Ion 7620 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":9250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":10000000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":10750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":11400000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 8400 (4 nm)","cpu":"1x3.25 GHz Cortex-A725\n3x3.0 GHz Cortex-A725\n4x2.1 GHz Cortex-A725","gpu":"Mali-G720 MC7","ram":"12-16GB, LPDDR5X (4 kênh)","storage":"256-512GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 2000 nits (HBM), 4400 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n2 MP, f/2.4 (depth)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng), 1/3.0\", 1.0µm","frontVideo":"1080p@30fps, gyro-EIS"},"battery":{"capacity":"Si/C Li-Ion 7620 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, 100% trong 55 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP65","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép","bluetooth":"6.0, A2DP, LE, aptX HD","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8.1 mm","weight":"212 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Sa Mạc","hex":"#E6DCD1"},{"name":"Cam","hex":"#F39676"},{"name":"Đen","hex":"#000000"},{"name":"Trắng","hex":"#EFF0F0"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10-turbo-pin-7000mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10-turbo-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 531, now(), now()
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
  'vivo-iqoo-z10-turbo-plus', 'Vivo iQOO Z10 Turbo Plus', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z10-plus-xam.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 4320Hz PWM, 2000 n","MediaTek Dimensity 9400 Plus • Pin Si/C Li-ion 8000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":11250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":11750000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":11750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":12250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9400 Plus (3 nm)","cpu":"1x3.73 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB, LPDDR5X Ultra (9600Mbps)","storage":"256-512GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 4320Hz PWM, 2000 nits (HBM), 5500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng), 1/3.0\", 1.0µm","frontVideo":"1080p@30fps, gyro-EIS"},"battery":{"capacity":"Si/C Li-ion 8000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, 55W PD/PPS\nSạc ngược (dây)\nHỗ trợ sạc nhánh"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP65","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8.2 mm","weight":"212 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xám","hex":"#A2A7AE"},{"name":"Vàng Sa Mạc","hex":"#E5DBCF"},{"name":"Trắng","hex":"#F5F5F5"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10-turbo-pro-plus.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10-turbo-plus-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 532, now(), now()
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
  'vivo-x200-5g', 'Vivo X200 5G', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x200-titan.jpg.webp',
  '["6.67 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak","MediaTek Dimensity 9400 • Pin Si/C 5800 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":12650000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":14050000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":15150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9400 (3 nm)","cpu":"1x3.63 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak)\n6.67 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~460 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.6, 70mm (tiềm vọng tele), 1/1.95\", PDAF, OIS, zoom quang 3x\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"32 MP, f/2.0, 20mm (góc siêu rộng), HDR","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C 5800 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS (L1), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"160.3 x 74.8 x 8 mm","weight":"202 g (Xanh Sapphire, Titan và Trắng)\n197 g (Đen)","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Titan","hex":"#C9C4C0"},{"name":"Trắng","hex":"#ECECEC"},{"name":"Xanh Sapphire","hex":"#183B8B"},{"name":"Đen","hex":"#2C2D2F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x200-5g-cao-cap.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x200-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 533, now(), now()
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
  'vivo-iqoo-15t', 'Vivo iQOO 15T', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-15t-xanh-mobilecity.jpg',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, , 4500","MediaTek Dimensity 9500 • Pin 8000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":12950000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":14450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":15650000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":17150000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":20350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 9500 (3 nm)","cpu":"1x4.21 GHz C1-Ultra\n3x3.5 GHz C1-Premium\n4x2.7 GHz C1-Pro","gpu":"Arm G1-Ultra","ram":"12-16GB","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, , 4500 nits (peak), HDR10+\n6.82 inches, 2K (1440 x 3168 pixels)\nMật độ điểm ảnh ~510 ppi\nKính cường lực Rock + Lớp phủ chống phản xạ","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), 1/1.56\", PDAF, OIS\n8 MP, f/2.2, 119˚ (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"8000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W, 44W UFCS, 55W PD3.0/PPS\nHỗ trợ sạc ngược"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, hồng ngoại, OTG"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#000000"},{"name":"Xanh","hex":"#C7D2E6"},{"name":"Trắng","hex":"#EDEDED"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-15t-dimensity.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-15t-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 534, now(), now()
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
  'vivo-x200-pro-mini', 'Vivo X200 Pro Mini', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x200-pro-mini-xanh-la.jpg.webp',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits ","MediaTek Dimensity 9400 • Pin Si/C 5700 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":13950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":16050000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":17850000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9400 (3 nm)","cpu":"1x3.63 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak)\n6.31 inches, 1.5K (1216 x 2640 pixels)\nTỷ lệ 19.5:9; mật độ điểm ảnh ~460 ppi","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 23mm (góc rộng), 1/1.28\", 1.22µm, PDAF, OIS\n50 MP, f/2.6, 70mm (tele tiềm vọng), 1/1.95\", PDAF, OIS, zoom quang 3x\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"4K@30/60fps, 1080p@30/60/120fps, gyro-EIS, HDR","frontCamera":"32 MP, f/2.0, 20mm (góc siêu rộng), HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C 5700 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc không dây 30W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS (L1), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"150.8 x 71.8 x 8.2 mm","weight":"187 g","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh lá","hex":"#B5C4B8"},{"name":"Hồng","hex":"#F7D9E3"},{"name":"Đen","hex":"#2A2F32"},{"name":"Trắng","hex":"#E3E3E3"},{"name":"Tím","hex":"#DCD5EB"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x200-pro-mini.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x200-pro-mini-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 535, now(), now()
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
  'vivo-x200s-5g', 'Vivo X200s 5G', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x200s-xanh.jpg.webp',
  '["6.67 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, HDR Vivid, 5000","MediaTek Dimensity 9400 Plus • Pin Si/C Li-Ion 6200 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":13950000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":15950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":15950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":16950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9400 Plus (3 nm)","cpu":"1x3.73 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, HDR Vivid, 5000 nits (peak)\n6.67 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~460 ppi\nHỗ trợ hình ảnh Ultra HDR","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.6, 70mm (tiềm vọng tele), 1/1.95\", PDAF, OIS, zoom quang 3x\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"4K@30/60fps, 1080p@30/60/120/240fps, gyro-EIS","frontCamera":"32 MP, f/2.0, 20mm (góc siêu rộng)","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 6200 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc không dây 40W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm 3D dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM Nano + eSIM\nHoặc 2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS (L1), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L1+L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"160 x 74.3 x 8 mm","weight":"203 g","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính phẳng; Màn hình đục lỗ phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh bạc hà","hex":"#CFE1DD"},{"name":"Tím","hex":"#E1DAF2"},{"name":"Trắng","hex":"#F2F2F4"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x200s-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x200s-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 536, now(), now()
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
  'vivo-iqoo-13-5g', 'Vivo iQOO 13 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/iqoo-13-mau-xam.jpg.webp',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, HDR10+","Qualcomm SM8750-AB Snapdragon 8 Elite • Pin Si/C 6150 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":14550000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":15600000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":16350000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":17050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8750-AB Snapdragon 8 Elite (3 nm)","cpu":"2x4.32 GHz Oryon V2 Phoenix L\n6x3.53 GHz Oryon V2 Phoenix M","gpu":"Adreno 830","ram":"12-16GB, LPDDR5X Ultra","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, HDR10+, 800 nits (typ), 1800 nits (HBM), 4500 nits (peak)\n6.82 inches, 2K (1440 x 3168 pixels)\nTỷ lệ 19.8: 9, mật độ điểm ảnh ~510 ppi\nChế độ bảo vệ mắt\nKính bảo vệ Crystal Optical","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/1.9, 46mm (tele), PDAF, OIS, zoom quang 2x, zoom kỹ thuật số 30x\n50 MP, f/2.0 (góc siêu rộng), 1/2.76\", AF","rearVideo":"8K@30fps, 4K@24/30/60fps, 1080p@30/60/120/240fps, gyro-EIS","frontCamera":"32 MP, f/2.5, (góc rộng), HDR","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C 6150 mAh","chargingPort":"Type-C","chargingTech":"Sạc siêu nhanh 120W, PPS\n100% pin trong 30 phút (QC)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio\nSnapdragon Sound","special":"Dual-LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS (G1), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC (360˚), hồng ngoại"},"design":{"dimensions":"163.4 x 76.7 x 7.99 mm (Trắng)\n163.4 x 76.7 x 8.13 mm (Xám, Đen và Xanh)","weight":"207 g (Trắng)\n213 g (Xám, Đen và Xanh)","materials":"Khung nhôm phẳng, Mặt lưng kính bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#F2F2F3"},{"name":"Đen","hex":"#0B0100"},{"name":"Xanh","hex":"#678466"},{"name":"Xám","hex":"#C4C5C7"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-13-5g-snapdragon-8-gen-4.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-13-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 537, now(), now()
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
  'vivo-x300-5g', 'Vivo X300 5G', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x300-tim.jpg',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, 2160Hz PWM, HDR10+","MediaTek Dimensity 9500 • Pin Si/C Li-Ion 6040 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":15950000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":17050000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":18150000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":19300000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":21150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 9500 (3 nm)","cpu":"1x4.21 GHz C1-Ultra\n3x3.5 GHz C1-Premium\n4x2.7 GHz C1-Pro","gpu":"Arm G1-Ultra","ram":"12-16GB, LPDDR5X Ultra Pro 4 kênh","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, 2160Hz PWM, HDR10+, HDR Vivid, 4500 nits (peak)\n6.31 inches, 1.5K (1216 x 2640 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~460 ppi","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"200 MP, f/1.7, 23mm (góc rộng), 1/1.4\", 0.56µm, PDAF, OIS\n50 MP, f/2.6, 70mm (tiềm vọng tele), zoom quang 3x, 1/1.95\", PDAF, OIS\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"4K@30/60/120fps, 1080p@30/60/120/240fps, gyro-EIS, 4K@120fps HDR","frontCamera":"50 MP, f/2.0 (góc siêu rộng), 1/2.76\", 0.64µm, AF","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 6040 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc không dây 40W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM Nano (Trung Quốc)\n2 SIM Nano + eSIM (Quốc tế)","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS (L1), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"150.6 x 71.9 x 8 mm","weight":"190 g","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng hồng","hex":"#ECF0E6"},{"name":"Xanh","hex":"#CCE3EA"},{"name":"Đen","hex":"#2F2D2D"},{"name":"Tím","hex":"#988599"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x300-5g-camera-zeiss.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x300-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 538, now(), now()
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
  'vivo-x200-pro-5g', 'Vivo X200 Pro 5G', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x200-pro-xanh-duong.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, Dolby Visi","MediaTek Dimensity 9400 • Pin Si/C 6000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":16250000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":18650000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":20450000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB (Vệ tinh)","price":21550000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9400 (3 nm)","cpu":"1x3.63 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB, LPDDR5X\nHoặc LPDDR5X Ultra Pro (chỉ dành cho phiên bản vệ tinh)","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, Dolby Vision, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~452 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 23mm (góc rộng), 1/1.28\", 1.22µm, PDAF, OIS\n200 MP, f/2.7, 85mm (tiềm vọng tele), 1/1.4\", 0.56µm, multi-directional PDAF, OIS, 3.7x optical zoom, macro 2.7:1\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"8K@30fps, 4K@30/60/120fps, 1080p, gyro-EIS, 10-bit HDR","frontCamera":"32 MP, f/2.0, 20mm (góc siêu rộng), HDR","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C 6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc không dây 30W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS (L1), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"162.4 x 76 x 8.2 mm (Đen)\n162.4 x 76 x 8.5 mm (Xanh sapphire, Titan, Trắng)","weight":"223 g (Đen)\n228 g (Xanh sapphire, Titan, Trắng)","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh Sapphire","hex":"#15317A"},{"name":"Đen","hex":"#2C2D31"},{"name":"Trắng","hex":"#EDEDED"},{"name":"Titan","hex":"#9C9794"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x200-pro-chip-khung-nhat.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x200-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 539, now(), now()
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
  'vivo-x200-ultra', 'Vivo X200 Ultra', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x200-ultra-trang.jpg.webp',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, Dolby Vision, HDR ","Qualcomm SM8750-AB Snapdragon 8 Elite • Pin Si/C Li-Ion 6000mAh"]'::jsonb, '[{"storage":"12/256 GB","price":21250000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":24250000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":26250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8750-AB Snapdragon 8 Elite (3 nm)","cpu":"2x4.32 GHz Oryon V2 Phoenix L\n6x3.53 GHz Oryon V2 Phoenix M","gpu":"Adreno 830","ram":"12-16GB, LPDDR5X Ultra (4 kênh)","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, Dolby Vision, HDR Vivid, 4500 nits (peak)\n6.82 inches, 2K (1440 x 3168 pixels)\nMật độ điểm ảnh ~510 ppi\nKính cường lực Armor","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.7, 35mm (góc rộng), 1/1.28\", 1.22µm, dual pixel PDAF, gimbal OIS\n200 MP, f/2.3, 85mm (tiềm vọng tele), 1/1.4\", 0.56µm, PDAF đa hướng, OIS, zoom quang 3.7x, macro 3.4:1 (ống kính zoom bổ sung tùy chọn: f/2.3, 200mm, zoom quang 2.35x, quang học Zeiss)\n50 MP, f/2.0, 14mm, 116˚ (góc siêu rộng), 1/1.28\", 1.22µm, PDAF điểm ảnh kép, OIS","rearVideo":"8K@30fps, 4K@30/60/120fps, 1080p@30/60/120/240fps, gyro-EIS, Dolby Vision HDR, 10-bit Log, HDR10+","frontCamera":"50 MP, f/2.5, 24mm (góc rộng), 1/2.76\", 0.64µm, AF, HDR","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 6000mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc không dây 40W\nHỗ trợ sạc ngược (dây + Không đây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm 3D dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Laser AF, cảm biến quang phổ màu, quang học Zeiss, lớp phủ ống kính Zeiss T*, đèn flash LED, toàn cảnh, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, 2 băng tần","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.1 x 76.8 x 8.7 mm","weight":"232 g (Đen, Đỏ)\n229 g (Trắng)","materials":"Khung nhôm phẳng, Mặt lưng kính cong rất nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#E6E6E6"},{"name":"Đen","hex":"#000000"},{"name":"Đỏ","hex":"#4F1A1B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x200-ultra-snapdragon-8-gen-4.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x200-ultra-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 540, now(), now()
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
  'vivo-iqoo-z10-lite-5g', 'Vivo iQOO Z10 Lite 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/iqoo-z10-lite-5g-xanh-duong.jpg.webp',
  '["6.74 inches • IPS LCD, 90Hz, 1000 nits (HBM)","MediaTek Dimensity 6300 • Pin 6000 mAh"]'::jsonb, '[{"storage":"4/128 GB","price":3050000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":3350000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15\nHỗ trợ cập nhật 2 bản Android chính","chipset":"MediaTek Dimensity 6300 (6 nm)","cpu":"2x2.4 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"4-8GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.74 inches","displayTech":"IPS LCD, 90Hz, 1000 nits (HBM)\n6.74 inches, HD+ (720 x 1600 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~260 ppi","resolution":"720 x 1600 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP (depth)","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.2 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP64","audio":"3.5 mm\nLoa kép stereo","special":"LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"FM radio"},"design":{"dimensions":"167.3 x 77 x 8.2 mm","weight":"202 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh dương","hex":"#B5D8F6"},{"name":"Xanh Lục Bảo","hex":"#395A61"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10-lite-5g-gia-re.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10-lite-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 541, now(), now()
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
  'vivo-y300-5g', 'Vivo Y300 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y300-xanh.jpg.webp',
  '["6.77 inches • AMOLED, 120Hz, 1300 nits (HBM), 1800 nits (peak)","Mediatek Dimensity 6300 • Pin Si/C 6500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":3750000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4100000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":5150000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":5850000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Mediatek Dimensity 6300 (6 nm)","cpu":"2x2.4 GHz Cortex-A76 & 6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 120Hz, 1300 nits (HBM), 1800 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi\nKính Strengthened","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (depth)","rearVideo":"1080p@30fps, gyro-EIS","frontCamera":"8 MP, f/2.1 (góc rộng), Panorama","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nSạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res & Hi-Res Wireless audio\n3D Panoramic Audio speaker (91.7dB)","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, 2 băng tần","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS, GALILEO, GLONASS, QZSS, BDS","other":"Không"},"design":{"dimensions":"163.6 x 76.2 x 7.8 mm","weight":"200 g","materials":"Khung viền nhựa, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#BEDED4"},{"name":"Trắng","hex":"#EDEDEF"},{"name":"Đen","hex":"#2E3139"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y300-5g-dimensity-6300.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y300-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 542, now(), now()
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
  'vivo-y300t-5g', 'Vivo Y300t 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y300t-trang.jpg.webp',
  '["6.72 inches • IPS LCD, 120Hz, 1050 nits (HBM)","MediaTek Dimensity 7300 • Pin Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":4250000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4750000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":5250000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":6250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 7300 (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB","storage":"128-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.72 inches","displayTech":"IPS LCD, 120Hz, 1050 nits (HBM)\n6.72 inches, Full HD+ (1080 x 2408 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~393 ppi","resolution":"1080 x 2408 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng)\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS","frontCamera":"8 MP, f/2.1 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP64","audio":"Không","special":"Ring-LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"NFC, hồng ngoại"},"design":{"dimensions":"165.7 x 76.3 x 8.2 mm (Xanh, Trắng)\n165.7 x 76.3 x 8.1 mm (Nâu cà phê)","weight":"208 g (Xanh, Trắng)\n204 g (Nâu cà phê)","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng Vân Đá","hex":"#E3E4E7"},{"name":"Xanh Dương","hex":"#B5D1DB"},{"name":"Nâu Cà Phê","hex":"#493C3B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y300t-5g-pin-6500mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y300t-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 543, now(), now()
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
  'vivo-iqoo-z11-lite-44w-5g', 'Vivo iQOO Z11 Lite 44W 5G', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-z11-lite-44w-5g-solar-flame.jpg',
  '["6.74 inches • IPS LCD, 120Hz, 1200 nits (HBM)","Mediatek Dimensity 6300 • Pin Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":4950000,"oldPrice":null,"discount":""},{"storage":"4/128 GB","price":5550000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":6250000,"oldPrice":null,"discount":""},{"storage":"6/256 GB","price":7350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6\nHỗ trợ cập nhật 2 bản OS chính","chipset":"Mediatek Dimensity 6300 (6 nm)","cpu":"2x2.4 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"4-6GB","storage":"64-256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.74 inches","displayTech":"IPS LCD, 120Hz, 1200 nits (HBM)\n6.74 inches, HD+ (720 x 1600 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~260 ppi","resolution":"720 x 1600 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/2.93\"\nỐng kính phụ","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.2 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W, PPS, 50% trong 38 phút\nHỗ trợ sạc ngược (dây) + Sạc nhánh (Bypass Charging)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP65","audio":"3.5 mm\nLoa kéo stereo","special":"LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS","other":"Không"},"design":{"dimensions":"167.4 x 77.1 x 8.4 mm","weight":"209 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh đậm","hex":"#3B3C5A"},{"name":"Bạc","hex":"#FAF7F4"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z11-lite-44w-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z11-lite-44w-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 544, now(), now()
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
  'vivo-y500-5g', 'Vivo Y500 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y500-5g-xanh.jpg.webp',
  '["6.77 inches • AMOLED,1 tỷ màu, 120Hz, 3840Hz PWM, 5000 nits (p","MediaTek Dimensity 7300 • Pin Si/C Li-Ion 8200 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5250000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6000000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6750000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 7300 (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED,1 tỷ màu, 120Hz, 3840Hz PWM, 5000 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (depth)","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS","frontCamera":"8 MP, f/2.1 (góc rộng), Panorama","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 8200 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP69/IP69","audio":"Không\nLoa kép\n24-bit/192kHz Hi-Res & Hi-Res Wireless audio\n3D Panoramic Audio speaker","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS, GALILEO, GLONASS, QZSS, BDS","other":"NFC"},"design":{"dimensions":"163.1 x 75.9 x 8.2 mm","weight":"213 g","materials":"Khung viền nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#DED4F7"},{"name":"Xanh","hex":"#B2D6E6"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y500-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y500-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 545, now(), now()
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
  'vivo-y28s-5g-global', 'Vivo Y28s 5G Global', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y28s-5g-global-tim.jpg.webp',
  '["6.56 inches • IPS LCD, 90Hz, 840 nits (HBM)","MediaTek Dimensity 6300 • Pin Li-Ion 5000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":5250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"MediaTek Dimensity 6300 (6 nm)","cpu":"2x2.4 GHz Cortex-A76\n6x2.0GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"8GB, LPDDR4X","storage":"256GB, eMMC 5.1","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.56 inches","displayTech":"IPS LCD, 90Hz, 840 nits (HBM)\n6.56 inches, HD+ (720 x 1612 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~269 ppi","resolution":"720 x 1612 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc 15W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"3.5 mm","special":"LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"FM radio (tùy theo thị trường/khu vực)\nNFC (tùy theo thị trường/khu vực)"},"design":{"dimensions":"163.6 x 75.6 x 8.4 mm","weight":"185 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#B6BFF6"},{"name":"Nâu","hex":"#241A1B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y28s-5g-global.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y28s-5g-global-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 546, now(), now()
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
  'vivo-iqoo-z10r-dgw', 'Vivo iQOO Z10R DGW', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z10r-xanh.jpg.webp',
  '["6.77 inches • AMOLED, 120Hz, 2160Hz PWM, HDR10+, 1300 nits (HB","MediaTek Dimensity 7400 • Pin 5700 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5450000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6050000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15\nHỗ trợ cập nhật cho 2 bản Android chính","chipset":"MediaTek Dimensity 7400 (4 nm)","cpu":"4x2.6 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 120Hz, 2160Hz PWM, HDR10+, 1300 nits (HBM), 1800 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~387 ppi\nSchott Xensation Alpha","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30/60fps, gyro-EIS","frontCamera":"32 MP, f/2.45 (góc rộng)","frontVideo":"4K@30fps, 1080p@30/60fps"},"battery":{"capacity":"5700 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Không"},"design":{"dimensions":"163.3 x 76.7 x 7.4 mm","weight":"184 g","materials":"Khung nhựa bo cong, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#8BC2D6"},{"name":"Trắng","hex":"#E9E8E6"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10r-dgw.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10r-dgw-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 547, now(), now()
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
  'vivo-y200-gt-5g', 'Vivo Y200 GT 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y200-gt-5g-xanh.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)","Qualcomm Snapdragon 7 Gen 3 • Pin 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5650000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6350000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":7050000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm Snapdragon 7 Gen 3 (4 nm)","cpu":"1x2.63 GHz Cortex-A715\n4x2.4 GHz Cortex-A715\n3x1.8 GHz Cortex-A510","gpu":"Adreno 720","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on Display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc ngược 7.5W (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nTích hợp loa kép","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"163.72 x 75.88 x 7.98 mm","weight":"194.6 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#6A96BE"},{"name":"Đen","hex":"#3F4142"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y200-gt-5g-pin-6000mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y200-gt-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 548, now(), now()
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
  'vivo-y29-chinh-hang', 'Vivo Y29 Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y29-trang.jpg.webp',
  '["6.68 inches • IPS LCD, 120Hz, 1000 nits (HBM)","Qualcomm SM6225 Snapdragon 685 • Pin Li-ion 6500mAh"]'::jsonb, '[{"storage":"6/128 GB","price":5850000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":6350000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6930000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15","chipset":"Qualcomm SM6225 Snapdragon 685 (6 nm)","cpu":"4x2.8 GHz Cortex-A73\n4x1.9 GHz Cortex-A53","gpu":"Adreno 610","ram":"6-8GB","storage":"128-256GB, eMMC 5.1","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.68 inches","displayTech":"IPS LCD, 120Hz, 1000 nits (HBM)\n6.68 inches, HD+ (720 x 1608 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~264 ppi","resolution":"720 x 1608 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (depth)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-ion 6500mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W, sạc 100% trong 92 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP64","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Ring-LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.0, A2DP, LE","gps":"QZSS\nGPS\nGLONASS\nGALILEO\nBEIDOU","other":"NFC, hồng ngoại"},"design":{"dimensions":"165.7 x 76.3 x 8.28 mm (Nâu)\n165.7 x 76.3 x 8.37 mm (Trắng)","weight":"205 g (Nâu)\n208 g (Trắng)","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Trắng","hex":"#F2F2F2"},{"name":"Nâu","hex":"#3C2A28"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y29-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y29-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 549, now(), now()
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
  'vivo-v40-lite-chinh-hang', 'Vivo V40 Lite Chính hãng', 'Vivo', 'V Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-v40-lite-chinh-hang-tim-thoi-khong.jpg.webp',
  '["6.67 inches • AMOLED E4, 1 tỷ màu, 120Hz, 1200 nits (HBM), 180","Qualcomm SM6225 Snapdragon 685 • Pin Li-Ion 5000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":5950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Qualcomm SM6225 Snapdragon 685 (6 nm)","cpu":"4x2.8 GHz Cortex-A73\n4x1.9 GHz Cortex-A53","gpu":"Adreno 610","ram":"8GB + 8GB (RAM ảo)\nLPDDR4X","storage":"256GB, UFS2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC\n(sử dụng chung với khay SIM)"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED E4, 1 tỷ màu, 120Hz, 1200 nits (HBM), 1800 nits (peak)\n6.67 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~395 ppi","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8, (góc rộng), 1/1.95\", 0.8µm, PDAF\n2 MP, f/2.4, (depth)","rearVideo":"1080p@30fps","frontCamera":"32 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc siêu nhanh 80W\nSạc 45% pin trong 15 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nLoa kép\n24-bit/192kHz Hi-Res audio","special":"Đèn Flash camera sau, Vòng sáng Aura camera sau\nCamera sau: Chụp ảnh, Chân dung, Chụp đêm, Quay video, Độ phân giải cao 50MP, Toàn cảnh, Căn chỉnh tài liệu, Chuyển động chậm, Tua nhanh thời gian, Chế độ chuyên nghiệp, Video hiển thị kép, Live Photo.\nCamera trước: Chụp ảnh, Chân dung, Chụp đêm, Quay video, Live photo."},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, băng tần kép","bluetooth":"5.0, A2DP, LE","gps":"QZSS, GPS, GLONASS, GALILEO, BEIDOU","other":"NFC"},"design":{"dimensions":"163.2 x 75.9 x 7.8 mm (Đen Vũ Trụ)\n163.2 x 75.9 x 8.0 mm (Bạc Titan, Tím Thời Không)","weight":"188 g (Đen Vũ Trụ)\n190 g (Bạc Titan, Tím Thời Không)","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Tím thời không","hex":"#EFD7F7"},{"name":"Bạc Titan","hex":"#BAB7B4"},{"name":"Đen vũ trụ","hex":"#3B374C"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v40-lite-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v40-lite-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 550, now(), now()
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
  'vivo-t3-5g', 'Vivo T3 5G', 'Vivo', 'T Series', 'Xách tay', 'assets/images/phones/vivo/vivo-t3-5g-xanh-nhat.jpg.webp',
  '["6.67 inches • AMOLED, 120Hz, 1800 nits (tối đa)","MediaTek Dimensity 7200 • Pin 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5990000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6590000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"MediaTek Dimensity 7200 (4 nm)","cpu":"2x2.8 GHz Cortex-A715\n6x2.0 GHz Cortex-A510","gpu":"Mali-G610 MC4","ram":"8GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 120Hz, 1800 nits (tối đa)\n6.67 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~395 ppi","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"50MP, Sony IMX882, f/1.8 (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps, OIS","frontCamera":"16 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP54","audio":"Không","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.3, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Không"},"design":{"dimensions":"163.17 × 75.81 × 7.83 mm (Xanh đậm)\n163.17 × 75.81 × 7.95 mm (Xanh nhạt)","weight":"185.5g (Xanh đậm)\n188 g (Xanh nhạt)","materials":"Khung nhựa vuông vức, Mặt lưng nhựa","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh Pha Lê","hex":"#CFF2F0"},{"name":"Xanh Vũ Trụ","hex":"#2D3649"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"T Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-t3-5g-dimensity-7200.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-t3-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 551, now(), now()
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
  'vivo-y400-pro-plus', 'Vivo Y400 Pro Plus', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y400-pro-plus-anh-minh-hoa.jpg.webp',
  '["6.77 inches • AMOLED, 1 tỷ màu, 144Hz","Qualcomm SM7750-AB Snapdragon 7 Gen 4 • Pin Si/C Li-Ion 8010 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":6150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Qualcomm SM7750-AB Snapdragon 7 Gen 4 (4 nm)","cpu":"1x2.8GHz Cortex-A720\n4x2.4GHz Cortex-A720\n3x1.8GHz Cortex-A520","gpu":"Adreno 722","ram":"8-12GB","storage":"128-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz\n6.77 inches, 1.5K","resolution":"1.5K","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), PDAF, OIS","rearVideo":"4K, 1080p","frontCamera":"32 MP, f/2.0 (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"Si/C Li-Ion 8010 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép","bluetooth":"5.4, A2DP, LE","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Khung viền phẳng, Mặt lưng phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y400-pro-plus-pin-8010mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y400-pro-plus-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 552, now(), now()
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
  'vivo-s20-5g', 'Vivo S20 5G', 'Vivo', 'S Series', 'Xách tay', 'assets/images/phones/vivo/vivo-s20-vang.jpg.webp',
  '["6.67 inches • AMOLED, 1 tỷ màu, 120Hz, 1300 nits (HBM), 5000 n","Qualcomm SM7550-AB Snapdragon 7 Gen 3 • Pin Si/C 6500 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":7200000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7900000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":8650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM7550-AB Snapdragon 7 Gen 3 (4 nm)","cpu":"1x2.63 GHz Cortex-A715\n3x2.4 GHz Cortex-A715\n4x1.8GHz Cortex-A510","gpu":"Adreno 720","ram":"8-16GB, LPDDR4X","storage":"256-512GB (UFS2.2)","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, 1300 nits (HBM), 5000 nits (peak)\n6.67 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~460 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.55\", PDAF, OIS\n8 MP, f/2.2, 106˚ (góc siêu rộng), AF","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), AF, HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, 2 băng tần, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, hồng ngoại"},"design":{"dimensions":"160.4 x 74.2 x 7.2 mm","weight":"186 g","materials":"Khung nhựa phẳng, Mặt lưng giả kính cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng nhạt","hex":"#F2EACF"},{"name":"Trắng kem","hex":"#F7F7F7"},{"name":"Đen xám","hex":"#171717"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s20-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s20-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 553, now(), now()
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
  'vivo-y300-pro-plus', 'Vivo Y300 Pro Plus', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y300-pro-plus-bac.jpg.webp',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, 800 nits (typ), 1300 ni","Qualcomm SM7635 Snapdragon 7s Gen 3 • Pin Si/C Li-Ion 7300 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6900000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":7950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":9050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM7635 Snapdragon 7s Gen 3 (4 nm)","cpu":"1x2.5 GHz Cortex-A720\n3x2.4 GHz Cortex-A720\n4x1.8 GHz Cortex-A520","gpu":"Adreno 710 (940 MHz)","ram":"8-12GB","storage":"128-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, 800 nits (typ), 1300 nits (HBM), 5000 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi\nAlways-on display","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n2 MP, f/2.4 (depth)","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS, OIS","frontCamera":"32 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 7300 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, 55W PPS, 44W UFCS\nHỗ trợ sạc ngược (dây) 7.5W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép","bluetooth":"5.2, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.4 x 76.4 x 7.89 mm (Bạc, Hồng)\n163.4 x 76.4 x 7.93 mm (Đen)","weight":"199 g","materials":"Khung nhựa bo cong, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Bạc","hex":"#E9EEF1"},{"name":"Đen","hex":"#000000"},{"name":"Hồng","hex":"#E7D4DD"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y300-pro-plus-pin-7k3.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y300-pro-plus-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 554, now(), now()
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
  'vivo-y37-pro-5g', 'Vivo Y37 Pro 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y37-pro-vang.jpg.webp',
  '["6.68 inches • IPS LCD, 120Hz, 1000 nits (HBM)","Qualcomm SM4450 Snapdragon 4 Gen 2 • Pin 6000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":6250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM4450 Snapdragon 4 Gen 2 (4 nm)","cpu":"2x2.2 GHz Cortex-A78\n6x2.0 GHz Cortex-A55","gpu":"Adreno 613","ram":"8GB","storage":"256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.68 inches","displayTech":"IPS LCD, 120Hz, 1000 nits (HBM)\n6.68 inches, HD+ (720 x 1608 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~264 ppi","resolution":"720 x 1608 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.2 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nSạc 50% pin trong 35 phút (QC)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"3.5 mm\nLoa kép stereo","special":"LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"4.2, A2DP, LE, aptX Adaptive","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"Không"},"design":{"dimensions":"165.7 x 76 x 8 mm","weight":"199 g","materials":"Khung nhựa vuông vức, Mặt lựng nhựa giả kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng","hex":"#F6DED2"},{"name":"Xanh lá","hex":"#B5D1A8"},{"name":"Đen","hex":"#3E4048"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y37-pro-5g-pin-6000-mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y37-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 555, now(), now()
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
  'vivo-iqoo-z10-5g', 'Vivo iQOO Z10 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9-china-trang.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR","MediaTek Dimensity 8400 • Pin 7000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 8400","cpu":"1x3.25 GHz Cortex-A725, 1MB L2\n3x3.0 GHz Cortex-A725, 512KB L2\n4x2.1 GHz Cortex-A725, 256KB L2","gpu":"Mali-G720 MC7","ram":"8-12GB","storage":"128-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), PDAF\n2 MP (độ sâu)","rearVideo":"4K, 1080p","frontCamera":"16 MP (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"7000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10-pin-sieu-lon.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 556, now(), now()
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
  'vivo-y300-gt', 'Vivo Y300 GT', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y300-gt-vang.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 5500 nits (peak)","MediaTek Dimensity 8400 • Pin Si/C Li-Ion 7620 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":6850000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":7560000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 8400 (4 nm)","cpu":"1x3.25 GHz Cortex-A725\n3x3.0 GHz Cortex-A725\n4x2.1 GHz Cortex-A725","gpu":"Mali-G720 MC7","ram":"8-12GB, LPDDR5X (4 kênh)","storage":"256-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 5500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng), 1/3.0\", 1.0µm","frontVideo":"1080p@30fps, gyro-EIS"},"battery":{"capacity":"Si/C Li-Ion 7620 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP65","audio":"Không","special":"Color spectrum sensor, LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép","bluetooth":"6.0, A2DP, LE, aptX HD","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8.1 mm","weight":"212 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng Sa Mạc","hex":"#E9DCCC"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y300-gt-pin-trau-gia-re.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y300-gt-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 557, now(), now()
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
  'vivo-iqoo-neo-9-pro-5g', 'Vivo iQOO Neo 9 Pro 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo-9-pro-do-trang.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits ","MediaTek Dimensity 9300 • Pin 5160 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8000000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":9050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"MediaTek Dimensity 9300 (4 nm)","cpu":"1x3.25 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.0 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (HBM)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), PDAF, OIS\n50 MP, f/2.0, 119˚ (góc siêu rộng), AF","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"5160 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W\nSạc 1-40% trong 9 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5)","other":"NFC"},"design":{"dimensions":"163.5 x 75.7 x 8 mm (Đen, Xanh dương)\n163.5 x 75.7 x 8.3 mm (Đỏ trắng)","weight":"190 g ( Đỏ trắng)\n196 g (Đen, Xanh dương)","materials":"Vuông vức, Mặt lưng da (đỏ trắng)","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng đỏ","hex":"#D1393E"},{"name":"Xanh dương","hex":"#B6CCE9"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-9-pro-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-9-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 558, now(), now()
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
  'vivo-y100-chinh-hang', 'Vivo Y100 Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y100-chinh-hang-kim-cuong-xanh.jpg.webp',
  '["6.67 inches • AMOLED E4, 120 Hz, 1800 nits (tối đa)","Qualcomm SM6225 Snapdragon 685 • Pin Li-ion 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":6950000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch OS 14","chipset":"Qualcomm SM6225 Snapdragon 685 (6 nm)","cpu":"4x2.8 GHz Cortex-A73\n4x1.9 GHz Cortex-A53","gpu":"Adreno 610","ram":"8GB + 8GB (RAM ảo)\nLPDDR4x","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED E4, 120 Hz, 1800 nits (tối đa)\n6.67 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9; Mật độ điểm ảnh 394 ppi\nKính cường lực","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng)\n2 MP, f/2.4, Flicker","rearVideo":"Chụp ảnh, Chân dung, Chụp đêm, Quay video, Độ phân giải cao, Toàn cảnh, Căn chỉnh tài liệu, Chuyển động chậm, Tua nhanh thời gian, Chế độ chuyên nghiệp, Video hiển thị kép, Live Photo","frontCamera":"8 MP, f/2.0 (góc rộng)\nChụp ảnh, Chân dung, Chụp đêm, Quay video, Live Photo","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W"},"features":{"sensors":"đang cập nhật!","security":"vân tay dưới màn hình","waterDust":"IP54","audio":"Không","special":"Xóa phông"},"connectivity":{"network":"4G LTE","sim":"1 Nano SIM + 1 Nano SIM / microSD","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band (2.4 GHz, 5 GHz)","bluetooth":"5.0","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"Không"},"design":{"dimensions":"163.17 × 75.81 × 7.79 mm (Pha Lê Đen)\n163.17 × 75.81 × 7.95 mm (Kim Cương Xanh)","weight":"186g (Pha Lê Đen)\n188g (Kim Cương Xanh)","materials":"Khung nhựa vuông vức, Mở khoá vân tay dưới màn hình","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Kim Cương Xanh","hex":"#C8F0EE"},{"name":"Pha Lê Đen","hex":"#303746"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y100-chinh-hang-snapdragon-685.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y100-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 559, now(), now()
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
  'vivo-v40-lite-5g-tich-hop-ai', 'Vivo V40 Lite 5G - Tích hợp AI', 'Vivo', 'V Series', 'Xách tay', 'assets/images/phones/vivo/vivo-v40-lite-idn-bac-titan.jpg.webp',
  '["6.67 inches • AMOLED, 1 tỷ màu, 120Hz, 1200 nits (HBM), 1800 n","Qualcomm SM4450 Snapdragon 4 Gen 2 • Pin Li-Ion 5000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":6990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8490000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Qualcomm SM4450 Snapdragon 4 Gen 2 (4 nm)","cpu":"2x2.2 GHz Cortex-A78\n6x1.95 GHz Cortex-A55","gpu":"Adreno 613","ram":"8-12GB","storage":"256-512GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, 1200 nits (HBM), 1800 nits (peak)\n6.67 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~395 ppi","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8, (góc rộng), 1/1.95\", 0.8µm, PDAF\n8 MP, f/2.2, 120° (góc siêu rộng)","rearVideo":"1080p@30fps","frontCamera":"32 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc siêu nhanh 80W\nSạc 80% pin trong 30 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, băng tần kép","bluetooth":"5.0, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"NFC"},"design":{"dimensions":"163.2 x 75.9 x 7.8 mm (Tím Than)\n163.2 x 75.9 x 8.0 mm (Bạc Titan)","weight":"188 g (Tím Than)\n190 g (Bạc Titan)","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Bạc Titan","hex":"#ACA6A6"},{"name":"Tím Than","hex":"#595175"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v40-lite-idn.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v40-lite-5g-tich-hop-ai-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 560, now(), now()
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
  'vivo-iqoo-neo-10r-5g', 'Vivo iQOO Neo 10R 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo-10r-xanh.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR10+, 4500 nits (peak","Qualcomm Snapdragon 8s Gen 3 • Pin Si/C 6400 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":7090000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7690000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":8290000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15\n(hỗ trợ cập nhật 3 bản Android chính)","chipset":"Qualcomm Snapdragon 8s Gen 3 (4 nm)","cpu":"1x3.0 GHz Cortex-X4\n4x2.8 GHz Cortex-A720\n3x2.0 GHz Cortex-A520","gpu":"Adreno 735","ram":"8-12GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR10+, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~452 ppi\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"32 MP, f/2.5 (góc rộng)","frontVideo":"4K@30/60fps, 1080p, gyro-EIS"},"battery":{"capacity":"Si/C 6400 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W, 55W PPS+PD\nSạc ngược 7.5W (dây)\nSạc nhánh Bypass charging"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP65","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, băng tần kép, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS, GLONASS, GALILEO, BDS, QZSS, NavIC","other":"Hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8 mm","weight":"196 g","materials":"Khung nhựa phẳng, Mặt lưng cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh dương","hex":"#6778D3"},{"name":"Titan ánh trăng","hex":"#ECEBE8"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-10r-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-10r-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 561, now(), now()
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
  'vivo-iqoo-z11s', 'Vivo iQOO Z11S', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-z11s-trang.jpg',
  '["6.83 inches • AMOLED, 1 tỷ màu, 144Hz, 2160Hz PWM, 1000 nits (","MediaTek Dimensity 7500 • Pin Si/C Li-Ion 10.000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":7150000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7950000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":9150000,"oldPrice":null,"discount":""},{"storage":"12/512","price":10650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 7500 (4 nm)","cpu":"4x2.6 GHz - C1 Pro\n4x2.0 GHz - C1 Nano","gpu":"Mali-G625","ram":"8-12GB, LPDDR4X kênh đôi","storage":"128-512GB, UFS3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.83 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, 2160Hz PWM, 1000 nits (typ), 2000 nits (HBM)\n6.83 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~450 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8, (góc rộng), PDAF","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"8 MP, f/2.05 (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"Si/C Li-Ion 10.000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68/IP69","audio":"Loa kép stereo","special":"LED flash, HDR, panorama, zoom kỹ thuật số 10x"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, SBC; AAC; aptX; aptX HD; LDAC","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, hống ngoại"},"design":{"dimensions":"63.9 x 76.5 x 8.6 mm","weight":"225 g","materials":"Khung nhựa phẳng, Lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#F5F5F5"},{"name":"Đen","hex":"#000000"},{"name":"Xanh","hex":"#B6CFCA"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z11s-pin-10000mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z11s-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 562, now(), now()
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
  'vivo-y700-pro-max', 'Vivo Y700 Pro Max', 'Vivo', 'Y Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-y700-pro-max-04.jpg',
  '["6.83 inches • AMOLED, 1 tỷ màu, 120Hz, 5000 nits (peak)","Qualcomm SM7635-AC Snapdragon 7s Gen 4 • Pin Si/C Li-Ion 10.000 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":7750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM7635-AC Snapdragon 7s Gen 4 (4 nm)","cpu":"1x2.7 GHz Cortex-A720 & 3x2.4 GHz Cortex-A720 & 4x1.8 GHz Cortex-A520","gpu":"Adreno 810","ram":"8-12GB","storage":"128-256GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.83 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, 5000 nits (peak)\n6.83 inches, 1.5K (1260 x 2800 pixels)","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\nỐng kính phụ","rearVideo":"1080p, gyro-EIS","frontCamera":"32 MP, f/2.5 (góc rộng)","frontVideo":"1080p, gyro-EIS"},"battery":{"capacity":"Si/C Li-Ion 10.000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc ngược có dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Loa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"GPS, GALILEO, GLONASS, BDS, QZSS","gps":"5.4, A2DP, LE, aptX HD, aptX Adaptive","other":"NFC, hồng ngoại"},"design":{"dimensions":"-","weight":"-","materials":"Khung nhôm phẳng, Mặt lưng sợi thủy tinh phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y700-pro-max.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y700-pro-max-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 563, now(), now()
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
  'vivo-y600-pro', 'Vivo Y600 Pro', 'Vivo', 'Y Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-y600-pro-0-2.jpg',
  '["6.83 inches • AMOLED,1 tỷ màu, 120Hz, 3840Hz PWM, 5000 nits (p","MediaTek Dimensity 7300e • Pin 10.200mAh"]'::jsonb, '[{"storage":"8/128 GB","price":8050000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":9050000,"oldPrice":null,"discount":""},{"storage":"8/512 GB","price":9850000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":9850000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":10550000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 7300e (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G610 MC2","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.83 inches","displayTech":"AMOLED,1 tỷ màu, 120Hz, 3840Hz PWM, 5000 nits (peak)\n6.83 inches, 1.5K (1272 x 2800 pixels)","resolution":"1272 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF","rearVideo":"1080p@30fps, 1080p@30fps, gyro-EIS","frontCamera":"32 MP (góc rộng), Panorama","frontVideo":"1080p@30fps"},"battery":{"capacity":"10.200mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68/IP69","audio":"Không","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS, GALILEO, GLONASS, QZSS, BDS","other":"NFC"},"design":{"dimensions":"163.9 x 76.5 x 8.2 mm","weight":"221 g","materials":"Mặt lưng và màn hình phẳng, Chuẩn kháng nước, bụi IP68/IP69","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#CF91F0"},{"name":"Xanh","hex":"#C9D6EF"},{"name":"Vàng","hex":"#EED081"},{"name":"Đen","hex":"#53565F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y600-pro-pin-10200mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y600-pro-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 564, now(), now()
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
  'vivo-iqoo-neo-10s', 'Vivo iQOO Neo 10S', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/iqoo-neo-10s-ro-ri.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 120Hz","Qualcomm SM8750-AB Snapdragon 8 Elite • Pin Si/C Li-Ion 7000 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":8450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8750-AB Snapdragon 8 Elite (3 nm)","cpu":"2x4.32 GHz Oryon V2 Phoenix L\n6x3.53 GHz Oryon V2 Phoenix M","gpu":"Adreno 830","ram":"12-16GB","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz\n6.78 inches, 2K\n(dự kiến)","resolution":"2K","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng)\n8 MP (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"Si/C Li-Ion 7000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm 3D dưới màn hình","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC, hồng ngoại"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Cảm biến vân tay siêu âm 3D dưới màn hình","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-10s-pin-khung.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-10s-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 565, now(), now()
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
  'vivo-v40e-5g', 'Vivo V40e 5G', 'Vivo', 'V Series', 'Xách tay', 'assets/images/phones/vivo/vivo-v40e-vang-dong.jpg.webp',
  '["6.77 inches • AMOLED,1 tỷ màu, 120Hz, HDR10+","MediaTek Dimensity 7300 • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":8550000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":9150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"MediaTek Dimensity 7300 (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED,1 tỷ màu, 120Hz, HDR10+\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/2.0 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n8 MP, f/2.2, 116˚ (góc siêu rộng)","rearVideo":"4K, 1080p, HDR, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0 (góc rộng), 1/2.76\", 0.64µm, AF","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay","waterDust":"IP64","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, băng tần kép","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"Không"},"design":{"dimensions":"163.7 x 75 x 7.5 mm","weight":"183 g","materials":"Khung nhựa bo cong, Mặt lưng nhựa bo cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng đồng","hex":"#B89287"},{"name":"Xanh bạc hà","hex":"#B0C0B5"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v40e-5g-dimensity-7300.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v40e-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 566, now(), now()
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
  'vivo-v50e-5g', 'Vivo V50e 5G', 'Vivo', 'V Series', 'Xách tay', 'assets/images/phones/vivo/vivo-v50e-xanh.jpg.webp',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1800 nits (peak","MediaTek Dimensity 7300 • Pin Li-Ion 5600 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":8650000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":9150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15","chipset":"MediaTek Dimensity 7300 (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8GB","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1800 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi\nKính cường lực Diamond Shield","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n8 MP, f/2.2, 116˚ (góc siêu rộng)","rearVideo":"4K, 1080p, HDR, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), 1/2.76\", 0.64µm, AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Li-Ion 5600 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Có","bluetooth":"Có","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"Không"},"design":{"dimensions":"163.3 x 76.7 x 7.4 mm (Trắng Ngọc Trai)\n163.3 x 76.7 x 7.6 mm (Xanh Sapphire)","weight":"186 g","materials":"Khung nhựa cong, Mặt lưng nhựa cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#434A84"},{"name":"Trắng","hex":"#F5F5F5"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v50e-5g-dimensity-7300.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v50e-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 567, now(), now()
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
  'vivo-v60e-5g', 'Vivo V60e 5G', 'Vivo', 'V Series', 'Xách tay', 'assets/images/phones/vivo/vivo-v60e-tim.jpg',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1600 nits (HBM)","Mediatek Dimensity 7360 Turbo • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":8950000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":9550000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":10150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15\nHỗ trợ cập 3 bản Android chính","chipset":"Mediatek Dimensity 7360 Turbo (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1600 nits (HBM), 5000 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi\nKính cường lực Diamond Shield","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"200 MP, f/1.9, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n8 MP, f/2.2, 120˚ (góc rộng)","rearVideo":"4K, 1080p, HDR, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), 1/2.76\", 0.64µm, AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc ngược (dây)\nHỗ trợ sạc nhánh Bypass charging"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, băng tần kép","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.5 x 77 x 7.5 mm","weight":"190 g","materials":"Khung nhựa cong, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#B4678D"},{"name":"Vàng","hex":"#F2E0D4"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v60e-5g-dimensity-7360-turbo.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v60e-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 568, now(), now()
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
  'vivo-iqoo-neo-10s-pro', 'Vivo iQOO Neo 10S Pro', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/iqoo-neo10s-pro-minh-hoa.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits ","Mediatek Dimensity 9400 Plus • Pin Si/C Li-Ion 6100 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":8950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Mediatek Dimensity 9400 Plus (3 nm)","cpu":"Mediatek Dimensity 9400 Plus (3 nm)\n8 nhân","gpu":"đang cập nhật!","ram":"12-16GB","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits (HBM)\n6.78 inches, 1.5K (1260 x 2800 pixels)","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), 1/1.49\", PDAF, OIS\n50 MP (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 6100 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 120W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-10s-pro-sieu-manh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-10s-pro-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 569, now(), now()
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
  'vivo-t3-ultra-5g', 'Vivo T3 Ultra 5G', 'Vivo', 'T Series', 'Xách tay', 'assets/images/phones/vivo/vivo-t3-ultra-xanh-bang-gia.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak","Mediatek Dimensity 9200 Plus • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":9450000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":10050000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":10650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Mediatek Dimensity 9200 Plus (4 nm)","cpu":"1x3.35 GHz Cortex-X3\n3x3.0 GHz Cortex-A715\n4x2.0 GHz Cortex-A510","gpu":"Immortalis-G715 MC11","ram":"8-12GB, LPDDR5X\n(RAM ảo 8-12GB)","storage":"128-256, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9; Mật độ điểm ảnh ~453 ppi\nSchott Xensation Alpha","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 24mm (góc rộng), 1/1.56\", 1.0µm, PDAF, OIS\n8 MP, f/2.2, 120˚ (góc siêu rộng), 1/4.0\", 1.12µm","rearVideo":"4K@30/60fps, 1080p@30fps, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 21mm (góc rộng), 1/2.76\", 0.64µm, AF, HDR","frontVideo":"4K@30/60fps, 1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W, Sạc 100% trong 56 ph (QC)\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP68","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, băng tần kép","bluetooth":"5.3, A2DP, LE","gps":"GPS, GALILEO, GLONASS, QZSS, BDS, NavIC","other":"Không"},"design":{"dimensions":"164.2 x 74.9 x 7.6 mm","weight":"192 g","materials":"Khung nhựa bo cong, Mặt lưng kính cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#C7D3BE"},{"name":"Xám","hex":"#777B7E"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"T Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-t3-ultra-5g-dimensity-9200-plus.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-t3-ultra-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 570, now(), now()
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
  'vivo-s30-5g', 'Vivo S30 5G', 'Vivo', 'S Series', 'Xách tay', 'assets/images/phones/vivo/vivo-s30-hong.jpg.webp',
  '["1260 x 2800 pixels • AMOLED, 1 tỷ màu, 120Hz, HDR, 1300 nits (HBM), 5","Qualcomm Snapdragon 7 Gen 4 • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":9750000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":10850000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":11950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm Snapdragon 7 Gen 4 (4 nm)","cpu":"1x2.8 GHz – Kryo Prime (Cortex-720)\n4x2.4 GHz – Kryo Gold (Cortex-720)\n3x1.8 GHz – Kryo Silver (Cortex-520)","gpu":"Adreno 722","ram":"12-16GB, LPDDR4X","storage":"256-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"1260 x 2800 pixels","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR, 1300 nits (HBM), 5000 nits (peak)\n6.67 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~460 ppi","resolution":"6.67 inches","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.7, 70mm (tele tiềm vọng), 1/1.95\", PDAF, OIS, zoom 3x\n8 MP, f/2.2, 106˚ (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), AF, HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nHỗ trợ sạc ngược (dây)\nBypass charging (sạc nhánh)"},"features":{"sensors":"đang cập nhật!","security":"Vân tay quang học dưới màn hình","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, hồng ngoại"},"design":{"dimensions":"160.2 x 74.4 x 7.5 mm","weight":"192 g","materials":"Khung nhựa phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Hồng","hex":"#F1E7EA"},{"name":"Xanh dương","hex":"#E0EFF6"},{"name":"Đe","hex":"#000000"},{"name":"Vàng","hex":"#F5EEDC"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s30-3g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s30-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 571, now(), now()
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
  'vivo-v50-lite-5g-chinh-hang', 'Vivo V50 Lite 5G Chính hãng', 'Vivo', 'V Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-v50-lite-5g-den-phantom.jpg.webp',
  '["6.77 inches • AMOLED, 120Hz, 1300 nits (HBM), 1800 nits (peak)","MediaTek Dimensity 6300 • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":9950000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":10950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch OS 15","chipset":"MediaTek Dimensity 6300 (6 nm)","cpu":"2x2.4 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"8-12GB, LPDDR4X","storage":"256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 120Hz, 1300 nits (HBM), 1800 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8, Sony IMX882 (góc rộng), 1/1.95\", 0.8µm, PDAF\n8 MP, f/2.2, 120˚ (góc siêu rộng)","rearVideo":"1080p@30fps","frontCamera":"32 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, 100% trong 52 phút\nSạc ngược 6W (dây)"},"features":{"sensors":"đang cập nhật!","security":"Vân tay quang học dưới màn hình","waterDust":"IP65","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"NFC"},"design":{"dimensions":"163.8 x 76.3 x 7.8 mm","weight":"197 g","materials":"Khung nhựa phẳng, Mặt lưng nhưa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen Phantom","hex":"#352932"},{"name":"Tím Fantasy","hex":"#C5B9D4"},{"name":"Vàng Titan","hex":"#AB9D96"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v50-lite-5g-chinh-hang-pin-6500mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v50-lite-5g-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 572, now(), now()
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
  'vivo-x300-fe-5g', 'Vivo X300 FE 5G', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x300-fe-minh-hoa.jpg',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits ","MediaTek Dimensity 9400 Plus • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":10150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15","chipset":"MediaTek Dimensity 9400 Plus (3 nm)","cpu":"1x3.73 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB","storage":"256-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak)\n6.31 inches, 1.5K (1216 x 2640 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~461 ppi","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), PDAF, OIS\n50 MP (tiềm vọng tele), zoom quang 3x\n8 MP (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, HDR","frontCamera":"50 MP (góc rộng), HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 90W, 100% trong 57 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x300-fe-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x300-fe-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 573, now(), now()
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
  'vivo-v40-5g', 'Vivo V40 5G', 'Vivo', 'V Series', 'Xách tay', 'assets/images/phones/vivo/vivo-v40-tim.jpg.webp',
  '["6.78 inches • AMOLED, HDR10+, 120Hz, 4500 nits (peak)","Qualcomm SM7550-AB Snapdragon 7 Gen 3 • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":10490000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":11090000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":11990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":12590000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Qualcomm SM7550-AB Snapdragon 7 Gen 3 (4 nm)","cpu":"1x2.63 GHz Cortex-A715\n3x2.4 GHz Cortex-A715\n4x1.8 GHz Cortex-A510","gpu":"Adreno 720","ram":"8-12GB","storage":"128-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, HDR10+, 120Hz, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~ 453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 24mm (góc rộng), PDAF, OIS\n50 MP, f/2.0, 15mm, 119˚ (góc rộng), AF","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 21mm (góc rộng), AF, HDR","frontVideo":"4K@30fps, 1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"cảm biến vân tay quang học","waterDust":"IP68/IP69","audio":"Không\nLoa kép âm thanh stereo","special":"Zeiss optics, Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, QZSS, BDS, NavIC","other":"NFC (tùy thuộc vào thị trường/khu vực)"},"design":{"dimensions":"164.2 x 75 x 7.6 mm","weight":"190 g","materials":"Khung nhựa bo tròn, Mặt lưng kính cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#6A6077"},{"name":"Xanh","hex":"#ABC9C9"},{"name":"Xám","hex":"#73747A"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v40-5g-snapdragon-7-gen-3.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v40-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 574, now(), now()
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
  'vivo-iqoo-15-mini', 'Vivo iQOO 15 Mini', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-15-mini-minh-hoa-01.jpg.webp',
  '["6.3 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, 3840Hz PWM, 4500 n","Snapdragon 8 Elite 2 • Pin Si/C 7000mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":11050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Snapdragon 8 Elite 2 (3 nm)","cpu":"Snapdragon 8 Elite 2 (3 nm)","gpu":"đang cập nhật!","ram":"12-16GB","storage":"256-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.3 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, 3840Hz PWM, 4500 nits (peak)\n6.3 inches, 2K (1440 x 3168 pixels)","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng)\n50 MP (góc siêu rộng)\n50MP (tele)","rearVideo":"4K, 1080p","frontCamera":"32 MP (góc rộng)","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C 7000mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 120W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Color spectrum sensor, Dual-LED flash, HDR, panorama"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-15-mini.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-15-mini-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 575, now(), now()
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
  'vivo-s50-5g', 'Vivo S50 5G', 'Vivo', 'S Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-s50-mobilecity-xanh-duong.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 120Hz, HDR","Qualcomm SM8635 Snapdragon 8s Gen 3 • Pin Li-Ion Si/C 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":11250000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":12350000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":12750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":13450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Qualcomm SM8635 Snapdragon 8s Gen 3 (4 nm)","cpu":"1x3.0 GHz Cortex-X4\n4x2.8 GHz Cortex-A720\n3x2.0 GHz Cortex-A520","gpu":"Adreno 735","ram":"12-16GB, LPDDR5X Ultra 4 kênh","storage":"256-512GB, UFS4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR\n6.59 inches, 1.5K (1260 x 2750 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh~459 ppi","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.7, 70mm (tiềm vọng tele), 1/1.95\", PDAF, OIS, zoom quang 3x\n8 MP, f/2.2, 110˚ (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Li-Ion Si/C 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nSạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, hồng ngoại"},"design":{"dimensions":"157.5 x 74.3 x 7.6 mm","weight":"196 g","materials":"Khung viền nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh dương","hex":"#E3F0FA"},{"name":"Tím","hex":"#F2EBFB"},{"name":"Đen","hex":"#0F0F0F"},{"name":"Trắng","hex":"#FFFFFF"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s50-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s50-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 576, now(), now()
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
  'vivo-iqoo-neo-11-pro', 'Vivo iQOO Neo 11 Pro', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-neo11-pro-minh-hoa.jpg.webp',
  '["6.78 inches • LTPO OLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits (H","Dimensity 9500 • Pin Si/C 7000 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":12450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Dimensity 9500 (3 nm)","cpu":"Dimensity 9500 (3 nm)\n8 nhân\n(dự kiến)","gpu":"đang cập nhật!","ram":"12-16GB","storage":"256GB-1TB, UFS 4.1\n(dự kiến)","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO OLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits (HBM), 4500 nits (peak)\n6.78 inches, 2K (1440 x 3200 pixels)\n(dự kiến)","resolution":"1440 x 3200 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.0, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF\n(dự kiến)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C 7000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 100W\nHỗ trợ sạc ngược (dây)\n(dự kiến)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-11-pro-sieu-manh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-11-pro-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 577, now(), now()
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
  'vivo-s30-pro-mini', 'Vivo S30 Pro Mini', 'Vivo', 'S Series', 'Xách tay', 'assets/images/phones/vivo/vivo-s30-pro-mini-xanh-ngoc.jpg.webp',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR, 1300 nits (HB","MediaTek Dimensity 9300 Plus • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":12650000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":13750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":14450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9300 Plus (4 nm)","cpu":"1x3.4 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.0 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12-16GB, LPDDR5X (4 kênh)","storage":"256-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR, 1300 nits (HBM), 5000 nits (peak)\n6.31 inches, 1.5K (1216 x 2640 pixels)\nTỷ lệ 19.5:9; mật độ điểm ảnh ~461 ppi","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.7, 70mm (tele tiềm vọng), 1/1.95\", PDAF, OIS, zoom 3x\n8 MP, f/2.2, 106˚ (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), AF, HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nHỗ trợ sạc ngược (dây)\nBypass charging (sạc nhánh)"},"features":{"sensors":"đang cập nhật!","security":"Vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"150.8 x 71.8 x 8 mm","weight":"186 g","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#E5F3F9"},{"name":"Hồng","hex":"#F2DBE5"},{"name":"Vàng","hex":"#F3ECDC"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s30-pro-mini.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s30-pro-mini-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 578, now(), now()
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
  'vivo-iqoo-15r', 'Vivo iQOO 15R', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-15r-12.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5","Qualcomm Snapdragon 8 Gen 5 • Pin Si/C Li-Ion 7600 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":12950000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":13850000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":15150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Qualcomm Snapdragon 8 Gen 5","cpu":"2x3.8 GHz Oryon V3 Phoenix L\n6x3.32 GHz Oryon V3 Phoenix M","gpu":"Adreno 829","ram":"12GB-16GB","storage":"256-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5000 nits (peak)\n6.59 inches, 1.5K (1260x2750 pixels)\nTỷ lệ 20:9\nAlways-on display","resolution":"1260x2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"32 MP, f/2.2 (góc rộng)","frontVideo":"4K@30fps"},"battery":{"capacity":"Si/C Li-Ion 7600 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 100W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP66/IP68/IP69/IP69","audio":"Không","special":"LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5.0","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC"},"design":{"dimensions":"157,61mm×74,42mm×7,9 mm","weight":"202 g","materials":"Khung viền nhôm phẳng, Mặt lưng phẳng bằng kính hoặc nhựa gia cố sợi","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Bạc","hex":"#BFC9D9"},{"name":"Đen","hex":"#4D4E50"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-15r.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-15r-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 579, now(), now()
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
  'vivo-v70-lite', 'Vivo V70 Lite', 'Vivo', 'V Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-v70-lite-000-6.jpg',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 3000 nits (peak","MediaTek Dimensity 7400 Turbo • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":13050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 7400 Turbo (4 nm)","cpu":"4x2.5 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB, LPDDR4X","storage":"256GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 3000 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nMật độ điểm ảnh ~388 ppi","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF\n8 MP, f/2.2, 120˚ (góc siêu rộng)","rearVideo":"1080p@30fps","frontCamera":"32 MP, f/2.5 (góc rộng), 1/3.1\"","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 90W, 100% pin trong 52 phút\nSạc ngược 6W (dây)\nHỗ trợ sạc nhánh Bypass charging"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65","audio":"đang cập nhật!","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"163.8 x 76.3 x 7.7 mm","weight":"194 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v70-lite-camera-xin.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v70-lite-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 580, now(), now()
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
  'vivo-s70-5g', 'Vivo S70 5G', 'Vivo', 'S Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-s70-xanh.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 5000 nits (peak)","MediaTek Dimensity 8450 • Pin Si/C Li-Ion 8000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":13350000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":14150000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":15700000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"MediaTek Dimensity 8450 (4 nm)","cpu":"1x3.25 GHz Cortex-A725\n3x3.00 GHz Cortex-A725\n4x2.10 GHz Cortex-A725","gpu":"Mali-G720 MC7","ram":"8-12GB","storage":"256-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 5000 nits (peak)\n6.59 inches, 1.5K (1260 x 2750 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~459 ppi","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), PDAF, OIS (CIPA 4.5)\n8 MP, f/2.2, 15mm, 110˚ (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 21mm (góc rộng), AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 8000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nSạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Type-C\nLoa kép stereo","special":"LED flash, panorama, HDR, color spectrum sensor"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"6.0, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS, GLONASS, GALILEO, BDS (B1I + B1C), QZSS","other":"NFC, hồng ngoại"},"design":{"dimensions":"157.4 x 74.9 x 8 mm","weight":"206 g","materials":"Khung nhôm phẳng + Mặt lưng kính phẳng, Kháng nước, bụi IP68/IP69","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#F9FBFA"},{"name":"Xanh","hex":"#D5E9EE"},{"name":"Đen","hex":"#333333"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s70-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s70-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 581, now(), now()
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
  'vivo-iqoo-16s', 'Vivo iQOO 16s', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-16s-bac.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5","Qualcomm SM8735 Snapdragon 8s Gen 4 • Pin Si/C Li-Ion 7650 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":13650000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":15150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7\nHỗ trợ cập nhật 5 bản OS chính","chipset":"Qualcomm SM8735 Snapdragon 8s Gen 4 (4 nm)","cpu":"1x3.21 GHz Cortex-X4\n3x3.0 GHz Cortex-A720\n2x2.8 GHz Cortex-A720\n2x2.0 GHz Cortex-A720","gpu":"Adreno 825","ram":"8GB (LPDDR5X)\n12GB (LPDDR5X Ultra - 9600Mbps)","storage":"256GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5000 nits (peak)\n6.59 inches, 1.5K (1260 x 2750 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~459 ppi","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", 1.0µm, PDAF, OIS\n50 MP, f/2.7, 73mm (tiềm vọng tele), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n8 MP, f/2.2, 15mm, 115˚ (góc siêu rộng), 1/4.0\", 1.12µm","rearVideo":"4K@30/60fps, 1080p@30/60fps, gyro-EIS","frontCamera":"32 MP (góc rộng)","frontVideo":"4K@30/60fps, 1080p@30/60fps, gyro-EIS"},"battery":{"capacity":"Si/C Li-Ion 7650 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc ngược dây\nSạc nhánh Bypass charging"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Type-C\nLoa kép stereo\nHi-Res Audio, Snapdragon sound","special":"Camera trước: Chế độ Chân dung, Ảnh, Video;\nCamera sau: Chế độ Chụp nhanh, Chế độ Ban đêm, Chân dung, Ảnh, Video, Tài liệu, Độ phân giải cao, Toàn cảnh, Quay chậm, Quay tua nhanh, Phơi sáng dài, Siêu trăng, Chế độ Chuyên nghiệp"},"connectivity":{"network":"5G","sim":"2 SIM Nano + eSIM (chỉ dùng tối đa 2 thuê bao cùng lúc)","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"6.0, A2DP, LE, aptX HD","gps":"GPS, GLONASS, GALILEO, BDS, QZSS, NavIC","other":"NFC, hồng ngoại"},"design":{"dimensions":"157.37 x 74.91 x 7.99 mm","weight":"206 g","materials":"Khung nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen Alpha","hex":"#757575"},{"name":"Xám Vector","hex":"#E6E6E6"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-16s.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-16s-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 582, now(), now()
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
  'vivo-s50-pro-mini', 'Vivo S50 Pro Mini', 'Vivo', 'S Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-s50-pro-mini-mobilecity-tim.jpg',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR","Qualcomm Snapdragon 8 Gen 5 • Pin Li-Ion Si/C 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":13850000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":14950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":16050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"2025, December 15","chipset":"Qualcomm Snapdragon 8 Gen 5 (3 nm)","cpu":"2x3.84 GHz Cortex-A76\n6x 3.32 GHz","gpu":"Adreno 829","ram":"12-16GB, LPDDR5X Ultra 4 kênh","storage":"256-512GB, UFS4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR\n6.31 inches, 1.5K (1216 x 2640 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~461 ppi","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 23mm (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.7, 70mm (tiềm vọng tele), 1/1.95\", PDAF, OIS, zoom quang 3x\n8 MP, f/2.2, 110˚ (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"50 MP, f/2.0, 22mm (góc rộng), AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Li-Ion Si/C 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nSạc không dây 40W\nSạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"150.8 x 71.8 x 8 mm","weight":"191 g","materials":"Khung viền nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#EFE4FB"},{"name":"Trắng","hex":"#FAFAFA"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s50-pro-mini-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s50-pro-mini-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 583, now(), now()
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
  'vivo-iqoo-z12-turbo', 'Vivo iQOO Z12 Turbo', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-z12-turbo-minh-hoa.jpg',
  '["6.83 inches • AMOLED, 1 tỷ màu, 165Hz, 2160Hz PWM","Qualcomm SM8850-AC Snapdragon 8 Elite Gen  • Pin Si/C Li-Ion 9000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":14450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":16450000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":17450000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":19450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM8850-AC Snapdragon 8 Elite Gen 5 (3 nm)","cpu":"2x4.6 GHz Oryon V3 Phoenix L\n6x3.62 GHz Oryon V3 Phoenix M","gpu":"Adreno 840","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.83 inches","displayTech":"AMOLED, 1 tỷ màu, 165Hz, 2160Hz PWM\n6.83 inches, 1.5K","resolution":"1.5K","glassProtection":"đang cập nhật!","rearCamera":"200 MP (góc rộng), PDAF, OIS\n8 MP (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"16 MP (góc rộng)","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 9000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo","special":"Cảm biến quang phổ màu, đèn flash LED, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5.0","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hngoại"},"design":{"dimensions":"-","weight":"-","materials":"Quạt tản nhiệt","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z12-turbo.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z12-turbo-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 584, now(), now()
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
  'vivo-iqoo-16r', 'Vivo iQOO 16R', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-16r-ro-ri-01.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 165Hz","MediaTek Dimensity 9600M • Pin 10.000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":14950000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":15950000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":16950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":17950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":19950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"OriginOS 7, Android 17","chipset":"MediaTek Dimensity 9600M (3 nm)","cpu":"1x4.21 GHz\n3x3.5 GHz\n4x2.7 GHz","gpu":"ARM G1-Ultra","ram":"8-16GB","storage":"256GB-1TB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 165Hz\n6.59 inches, 1.5K (1260 x 2750 pixels)","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), OIS\n8 MP (góc siêu rộng)","rearVideo":"4K, 1080p","frontCamera":"16 MP (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"10.000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 100W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"-"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"-","weight":"-","materials":"-","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-16r.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-16r-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 585, now(), now()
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
  'vivo-v40-pro-5g', 'Vivo V40 Pro 5G', 'Vivo', 'V Series', 'Xách tay', 'assets/images/phones/vivo/vivo-v40-pro-xanh.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, HDR10+, 120Hz, 4500 nits (peak","MediaTek Dimensity 9200+ • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":14990000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":15990000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":16790000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"MediaTek Dimensity 9200+ (4 nm)","cpu":"1x3.35 GHz Cortex-X3\n3x3.0 GHz Cortex-A715\n4x2.0 GHz Cortex-A510","gpu":"Immortalis-G715 MC11","ram":"8-12GB","storage":"256-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, HDR10+, 120Hz, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 24mm (góc rộng), PDAF, OIS\n50 MP, f/1.9, 50mm (tele), PDAF, OIS, zoom quang 2x\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), AF","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 21mm (góc rộng), AF, HDR","frontVideo":"4K@30fps, 1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"cảm biến vân tay quang học","waterDust":"IP68/IP69","audio":"Không\nLoa kép âm thanh stereo","special":"Zeiss optics, Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.3, A2DP, LE","gps":"GPS, GALILEO, GLONASS, QZSS, BDS, NavIC","other":"NFC (tùy thuộc vào thị trường/khu vực)"},"design":{"dimensions":"164.4 x 75.1 x 7.6 mm","weight":"192 g","materials":"Khung nhựa bo tròn, Mặt lưng kính cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#A2C1C1"},{"name":"Xám","hex":"#6A6A71"},{"name":"Trắng","hex":"#EFF0F3"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v40-pro-5g-dimensity-9200-plus.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v40-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 586, now(), now()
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
  'vivo-s70-flagship-edition', 'Vivo S70 Flagship Edition', 'Vivo', 'S Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-s70-flagship-edition-xanh.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 5000 nits (peak)","Qualcomm SM8735 Snapdragon 8s Gen 4 • Pin Si/C Li-Ion 8000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":15650000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":17600000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":19550000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM8735 Snapdragon 8s Gen 4 (4 nm)","cpu":"1x3.21 GHz Cortex-X4\n3x3.0 GHz Cortex-A720\n2x2.8 GHz Cortex-A720\n2x2.0 GHz Cortex-A720","gpu":"Adreno 825","ram":"12-16GB","storage":"256-512GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 5000 nits (peak)\n6.59 inches, 1.5K (1260 x 2750 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~459 ppi","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.56\", 1.0µm, PDAF, OIS\n64 MP, f/2.7, 72mm (tiềm vọng tele), 1/2.0\", 0.7µm, PDAF (15cm - ∞), OIS (CIPA 5.0), zoom quang 3.1x\n8 MP, f/2.2, 15mm, 110˚ (góc siêu rộng)","rearVideo":"4K, 1080p, gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 21mm (góc rộng), AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 8000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, PD\nSạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Type-C\nLoa kép stereo","special":"LED flash, panorama, HDR, color spectrum sensor"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"6.0, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS, GLONASS, GALILEO, BDS (B1I + B1C), QZSS","other":"NFC, hồng ngoại"},"design":{"dimensions":"157.4 x 74.9 x 7,99mm","weight":"210 g","materials":"Khung nhôm phẳng + Mặt lưng kính phẳng, Kháng nước, bụi IP68/IP69","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#F6F8F8"},{"name":"Xanh","hex":"#D9F1F7"},{"name":"Đen","hex":"#585858"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s70-flagship-edition.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s70-flagship-edition-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 587, now(), now()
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
  'vivo-x300-pro-mini', 'Vivo X300 Pro Mini', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x300-pro-mini-minh-hoa.jpg.webp',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits ","MediaTek Dimensity 9500 • Pin Si/C 5700 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":15950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 9500 (3 nm)","cpu":"2x4 GHz Cortex-X930\n6x Cortex-A730","gpu":"Immortalis-G9xx","ram":"12-16GB","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak)\n6.31 inches, 1.5K (1216 x 2640 pixels)","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), PDAF, OIS\n50 MP (tiềm vọng tele), PDAF, OIS, zoom quang 3x\n50 MP (góc siêu rộng), AF","rearVideo":"4K, 1080p, gyro-EIS, HDR","frontCamera":"32 MP (góc siêu rộng), HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C 5700 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 90W\nSạc không dây 30W\nHỗ trợ sạc ngược không dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x300-pro-mini.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x300-pro-mini-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 588, now(), now()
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
  'vivo-x200-fe', 'Vivo X200 FE', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x200-fe-vang.jpg.webp',
  '["6.31 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits ","MediaTek Dimensity 9300+ • Pin Si/C Li-Ion 6500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":16850000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":18350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, Funtouch 15","chipset":"MediaTek Dimensity 9300+ (4 nm)","cpu":"1x3.4 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.0 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12GB, LPDDR5X","storage":"256-512GB, UFS3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.31 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, 4500 nits (peak)\n6.31 inches, 1.5K (1216 x 2640 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~461 ppi","resolution":"1216 x 2640 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", 1.0µm, PDAF\n50 MP, f/2.7, 70mm (tiềm vọng tele), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n8 MP, f/2.2 (góc siêu rộng), 1/4.0\", 1.12µm","rearVideo":"4K@30/60fps, 1080p@30/60/120fps, gyro-EIS, HDR","frontCamera":"50 MP, f/2.0 (góc rộng), HDR","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W, 100% trong 57 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Vân tay quang học dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Laser AF, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano + eSIM (tối đa 2 SIM cùng lúc)","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD","gps":"GPS, GALILEO, GLONASS, QZSS, BDS","other":"NFC, hồng ngoại"},"design":{"dimensions":"150.83 x 71.76 x 7.99 mm","weight":"186 g","materials":"Khung nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng","hex":"#F2E6D1"},{"name":"Xanh dương","hex":"#CCE2E8"},{"name":"Hồng","hex":"#F7C1D8"},{"name":"Đen","hex":"#39393B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x200-fe-quoc-te.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x200-fe-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 589, now(), now()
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
  'vivo-x100s-pro-5g', 'Vivo X100s Pro 5G', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x100s-pro-xam.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, 3000 nits (tối đa)","MediaTek Dimensity 9300+ • Pin Li-Ion 5400 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":17650000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":19750000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":21900000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"MediaTek Dimensity 9300+ (4 nm)","cpu":"1x3.40 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.00 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, 3000 nits (tối đa)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8, 23mm (góc rộng), PDAF, Laser AF, OIS\n50 MP, f/2.5, 100mm (tele tiềm vọng), PDAF (18cm - ∞), OIS, zoom quang 4.3x\n50 MP, f/2.0, 15mm, 119 (góc siêu rộng), AF","rearVideo":"8K@30fps (China model only), 4K@30/60fps, 1080p, gyro-EIS, Cinematic mode (4K)","frontCamera":"32 MP, f/2.0, 20mm (góc rộng). HDR","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Li-Ion 5400 mAh","chargingPort":"Type-C","chargingTech":"Sạc siêu nhanh 100W\nSạc không dây 50W\nSạc ngược qua dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP69/IP68","audio":"Không\n2 loa stereo (24-bit/192kHz Hi-Res audio)","special":"Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, Cổng hồng ngoại"},"design":{"dimensions":"164.1 x 75.3 x 8.9 mm","weight":"224 g","materials":"Khung nhôm bo cong, Mặt lưng kính cong; Màn hình cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xám","hex":"#2D2E30"},{"name":"Trắng","hex":"#E8E8E8"},{"name":"Titanium","hex":"#A29890"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x100s-pro-5g-dimensity-9300-plus.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x100s-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 590, now(), now()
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
  'vivo-x300-e', 'Vivo X300 E', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x300e-cam.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5","Qualcomm SM8845 Snapdragon 8 Gen 5 • Pin Si/C Li-Ion 7200 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":18750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":20750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Qualcomm SM8845 Snapdragon 8 Gen 5 (3 nm)","cpu":"2x3.8 GHz Oryon V3 Phoenix L\n6x3.32 GHz Oryon V3 Phoenix M","gpu":"Adreno 829","ram":"12GB, LPDDR5X 4 kênh","storage":"256-512GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5000 nits (peak)\n6.59 inches, 1.5K (1260 x 2750 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~459 ppi","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", 1.0µm, PDAF, OIS\n50 MP, f/2.7, 73mm (tiền vọng), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n8 MP, f/2.2, 15mm, 115˚ (góc siêu rộng), 1/4.0\", 1.12µm, AF","rearVideo":"4K, 1080p; gyro-EIS, OIS","frontCamera":"50 MP, f/2.0, 20 mm (góc rộng), 1/2,76\", 0,64µm, AF","frontVideo":"4K, 1080p"},"battery":{"capacity":"Si/C Li-Ion 7200 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm 3D dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"Ống kính Zeiss, đèn flash LED, chụp toàn cảnh, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS, NavIC (L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"157.5 x 74.3 x 7.8 mm (Đen và Cam)\n157.5 x 74.3 x 8 mm (Trắng)","weight":"203 g (Trắng)\n199.5 g (Đen và Cam)","materials":"Khung nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#171717"},{"name":"Trắng","hex":"#FFFFFF"},{"name":"Cam","hex":"#D3945F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x300e-cao-cap-gia-re.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x300-e-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 591, now(), now()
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
  'vivo-x300s', 'Vivo X300s', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x300s-pin-0-2.jpg',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, 2160Hz PWM, HDR10+, HDR","MediaTek Dimensity 9500 • Pin Si/C Li-Ion 7100 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":19050000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":20950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":22850000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":26650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"MediaTek Dimensity 9500 (3 nm)","cpu":"1x4.21 GHz C1-Ultra\n3x3.5 GHz C1-Premium\n4x2.7 GHz C1-Pro","gpu":"Arm G1-Ultra","ram":"12-16GB, LPDDR5X Ultra Pro 4 kênh","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, 2160Hz PWM, HDR10+, HDR Vivid, Dolby Vision, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~452 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 24mm (góc rộng), 1/1.28\", 1.22µm, PDAF, OIS\n50 MP, f/2.7, 85mm (tiềm vọng tele)\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"8K@30fps, 4K@30/60/120fps, 1080p@30/60/120/240fps, gyro-EIS, 4K@120fps 10-bit Log, Dolby Vision HDR","frontCamera":"32 MP, f/2.0 (góc rộng), AF","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 7100 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 90W\nSạc không dây 40W\nHỗ trợ sạc ngược có dây và không dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"đang cập nhật!","special":"Laser AF, color spectrum sensor, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"Khung hợp kim nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#D2DCC4"},{"name":"Tím","hex":"#E4E2F3"},{"name":"Bạc","hex":"#F3F3F3"},{"name":"Titan","hex":"#7E7C7B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x300s-pin-7100mah.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x300s-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 592, now(), now()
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
  'vivo-x100-ultra-5g', 'Vivo X100 Ultra 5G', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x100-ultra-titan.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, Dolby Vision, HDR,","Qualcomm SM8650-AB Snapdragon 8 Gen 3 • Pin 5500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":19950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":22850000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":25250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)","cpu":"1x3.3 GHz Cortex-X4\n3x3.2 GHz Cortex-A720\n2x3.0 GHz Cortex-A720\n2x2.3 GHz Cortex-A520","gpu":"Adreno 750","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, Dolby Vision, HDR, 3000 nits (tối đa)\n6.78 inches, QHD+ (1440 x 3200 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~517 ppi","resolution":"1440 x 3200 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8, 23mm (góc rộng), 1/0.98\", 1.6µm, dual pixel PDAF, gimbal OIS\n200 MP, f/2.7, 85mm (tele tiềm vọng), PDAF, OIS, zoom quang 3.7x\n50 MP, f/2.2, 14mm, 116˚ (góc siêu rộng), AF","rearVideo":"8K@30fps, 4K@30/60/120fps, 1080p, gyro-EIS, Cinematic mode (4K), Dolby Vision HDR","frontCamera":"50 MP, f/2.5 (góc rộng), HDR","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc không dây 30W\nHỗ trợ sạc ngược qua dây"},"features":{"sensors":"đang cập nhật!","security":"cảm biến vân tay siêu âm","waterDust":"IP69/IP68","audio":"Không\nLoa kép stereo (24-bit/192kHz Hi-Res audio)","special":"Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"164.1 x 75.6 x 9.2 mm","weight":"229 g","materials":"Khung kim loại bo cong, Mặt lưng kính cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Titanium","hex":"#ADAAA5"},{"name":"Trắng","hex":"#F5F5F5"},{"name":"Xám","hex":"#3E3F43"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x100-ultra-5g-ket-noi-ve-tinh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x100-ultra-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 593, now(), now()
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
  'vivo-x500-e-5g', 'Vivo X500 E 5G', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x500-e-xanh.jpg',
  '["6.59 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5","Qualcomm SM7750-AB Snapdragon 7 Gen 4 • Pin Si/C Li-Ion 7200 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":19950000,"oldPrice":null,"discount":""},{"storage":"8/512 GB","price":20950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM7750-AB Snapdragon 7 Gen 4 (4 nm)","cpu":"1x2.8 GHz Cortex-720\n4x2.4 GHz Cortex-720\n3x1.8 GHz Cortex-520","gpu":"Adreno 722","ram":"8GB, LPDDR4X","storage":"256-512GB (UFS 3.1)","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.59 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM), 5000 nits (peak)\n6.59 inches, 1.5K (1260 x 2750 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~459 ppi","resolution":"1260 x 2750 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), 1/1.56\", 1.0µm, PDAF, OIS (CIPA 4.5)\n50 MP, f/2.7, 73mm (tiềm vọng telephoto), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n8 MP, f/2.2, 15mm, 115˚ (góc siêu rộng), 1/4.0\", 1.12µm","rearVideo":"4K@30/60fps, 1080p@30/60fps, gyro-EIS","frontCamera":"50 MP, f/2.0, 20mm (góc rộng), 1/2.76\", 0.64µm, AF","frontVideo":"4K@30/60fps, 1080p@30/60fps, gyro-EIS"},"battery":{"capacity":"Si/C Li-Ion 7200 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc ngược dây\nSạc nhánh Bypass charging"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Type-C\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano + eSIM (tối đa 2 thuê bao cùng lúc)","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS, NavIC","other":"NFC, hồng ngoại"},"design":{"dimensions":"157.5 x 74.3 x 7.7 mm","weight":"203 g","materials":"Khung nhôm phẳng, Mặt lưng kính phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#1C1C1C"},{"name":"Xanh","hex":"#6E9594"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x500-e-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x500-e-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 594, now(), now()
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
  'vivo-iqoo-15-ultra', 'Vivo iQOO 15 Ultra', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/vivo-iqoo-15-ultra-0-1.jpg',
  '["6.85 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HB","Snapdragon 8 Elite Gen 5 • Pin 7400mAh"]'::jsonb, '[{"storage":"16/256 GB","price":21350000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":23250000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":25650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Snapdragon 8 Elite Gen 5 (3 nm)","cpu":"2x4.6 GHz Oryon V3 Phoenix L\n6x3.62 GHz Oryon V3 Phoenix M","gpu":"Adreno 840","ram":"12-16GB, LPDDR5X Ultra","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.85 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR, 1800 nits (HBM)\n6.85 inches, 2K (1440 x 3168 pixels)","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng), PDAF, OIS\n50 MP (tele tiềm vọng), PDAF, OIS\n50 MP (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"32 MP (góc rộng), HDR","frontVideo":"4K 60fps"},"battery":{"capacity":"7400mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 100W\nSạc không dây 40W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP68","audio":"đang cập nhật!","special":"Dual-LED flash, HDR, panorama"},"connectivity":{"network":"4G LTE","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"163.7 x 76.8 x 8.7 mm","weight":"227 g","materials":"Kháng nước, bụi IP68, Tích hợp quạt gió tản nhiệt","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#36342E"},{"name":"Bạc","hex":"#A9ADBB"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-15-ultra-cao-cap-IP68.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-15-ultra-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 595, now(), now()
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
  'vivo-x500s-5g', 'Vivo X500s 5G', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x500s-minh-hoa.jpg',
  '["6.85 inches • AMOLED, 1 tỷ màu, 144Hz, HDR10+, 2000 nits (HBM)","MediaTek Dimensity 9600 Pro • Pin Si/C Li-Ion 8000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":23450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":25450000,"oldPrice":null,"discount":""},{"storage":"12 GB/1 TB","price":26950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"MediaTek Dimensity 9600 Pro (2 nm)","cpu":"2x4.55 GHz C2-Ultra, 2MB L2 cache\n3x 3x4.35 GHz C2-Pro, 1MB L2 cache\n3x 3x3.10 GHz C2-Pro, 512KB L2 cache","gpu":"Mali-G2-Ultra-NX","ram":"12GB","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.85 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR10+, 2000 nits (HBM), 4000 nits (peak)\n6.85 inches, 2K","resolution":"4K","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.7, 23mm (góc rộng), 1/1.28\", 1.22µm, PDAF, OIS\n64 MP, f/2.6, 72mm (tiềm vọng tele), zoom quang 3x, 1/2.0\", 0.7µm, PDAF (15cm - ∞), OIS\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"8K@30fps, 4K@30/60/120fps, 1080p@30/60/120/240fps, HDR, gyro-EIS, 4K@120fps 10-bit Log","frontCamera":"50 MP, f/2.0, 20mm (góc siêu rộng), 1/2.76\", 0.64µm, AF","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 8000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh 90W\nSạc không dây 40W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Laser AF, color spectrum sensor, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x500s-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x500s-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 596, now(), now()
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
  'vivo-x500-pro', 'Vivo X500 Pro', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x500-pro-cam.jpg',
  '["6.36 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, Dolby Visi","MediaTek Dimensity 9600 Pro • Pin Si/C Li-Ion 6510 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":25250000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":29150000,"oldPrice":null,"discount":""},{"storage":"12 GB/1 TB","price":33050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7\nHỗ trợ cập nhật 5 bản OS chính","chipset":"MediaTek Dimensity 9600 Pro (2 nm)","cpu":"2x4.55 GHz\n3x4.35 GHz\n3x3.1 GHz","gpu":"Mali-G2-Ultra-NX","ram":"12GB","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.36 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, Dolby Vision, 2000 nits (HBM), 4500 nits (peak)\n6.36 inches, 1.5K (1216 x 2660 pixels)\nTỷ lệ 19.5:9, mật độ điểm ảnh ~459 ppi\nHỗ trợ hình ảnh Ultra HDR","resolution":"1216 x 2660 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6, 24mm (góc rộng), 1/1.28\", 1.22µm, PDAF, OIS\n64 MP, f/2.5, 85mm (tele tiềm vọng), 1/2.0\", 0.7µm, PDAF (18cm - ∞), OIS, zoom quang 3.5x\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), 1/2.75\", 0.64µm, AF","rearVideo":"8K@30fps, 4K@30/60/120/240fps, 1080p@30/60/120/240fps, 17 EV TrueDynamic Log, Dolby Vision HDR, 4K@120fps 10-bit Log, 10-bit 422 APV","frontCamera":"50 MP, f/2.0, 20mm (góc rộng), 1/2.76\", 0.64µm, AF","frontVideo":"4K@30/60fps, 1080p@30/60fps"},"battery":{"capacity":"Si/C Li-Ion 6510 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 90W\nSạc không dây 40W\nSạc ngược: Không dây + Có dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Laser AF, color spectrum sensor, Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"Bản Quốc tế: 2 SIM Nano + eSIM (tối đa chỉ dùng được 2 thuê bao cùng lúc)\nBản Trung Quốc 2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4/6.0, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS (L1), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L1+L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"151.78 x 71.92 x 7.95 mm (Đen)\n151.78 x 71.92 x 8.12 mm (Màu còn lại)","weight":"192 g (Đen)\n197 g (Màu còn lại)","materials":"Khung nhôm phẳng, Mặt lưng kính phẳng/nhựa gia cố sợi thủy tinh","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh bạc","hex":"#BDC1CA"},{"name":"Đen","hex":"#373D3F"},{"name":"Cam","hex":"#D89673"},{"name":"Trắng","hex":"#F2F2F2"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x500-pro.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x500-pro-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 597, now(), now()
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
  'vivo-x-fold-5', 'Vivo X Fold 5', 'Vivo', 'X Fold', 'Xách tay', 'assets/images/phones/vivo/vivo-x-fold-5-xanh-la.jpg.webp',
  '["8.03 inches (màn chính) • Màn chính: Foldable LTPO AMOLED, 1 tỷ màu, 120Hz","Qualcomm SM8650-AB Snapdragon 8 Gen 3 • Pin Si/C Li-Ion 6000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":25550000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":29050000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":31050000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":34650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)","cpu":"1x3.3 GHz Cortex-X4\n3x3.2 GHz Cortex-A720\n2x3.0 GHz Cortex-A720\n2x2.3 GHz Cortex-A520","gpu":"Adreno 750","ram":"12-16GB, LPDDR5X Ultra","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"8.03 inches (màn chính)\n6.53 inches (màn phụ)","displayTech":"Màn chính: Foldable LTPO AMOLED, 1 tỷ màu, 120Hz, 5280Hz PWM, HDR10+, Dolby Vision, 4500 nits (peak)\n8.03 inches, 2200 x 2480 pixels\nMàn phụ: LTPO AMOLED, 120Hz, HDR10+, Dolby Vision, 5500 nits (peak)\n6.53 inches, 1172 x 2748 pixels, tỷ lệ 21:9","resolution":"2200 x 2480 pixels (màn chính)\n1172 x 2748 pixels (màn phụ)","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6 (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.6, 85mm (tele tiềm vọng), 1/1.95\", PDAF, OIS, zoom quang 3x\n50 MP, f/2.1, 15mm, 119˚ (góc siêu rộng), 1/2.76\", PDAF","rearVideo":"8K@30fps, 4K@30/60fps, 1080p@30/60fps, gyro-EIS","frontCamera":"Màn chính: 20 MP, f/2.4 (góc rộng)\nMàn phụ: 20 MP, f/2.4 (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"Si/C Li-Ion 6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc không dây 40W\nHỗ trợ sạc ngược không dây (5W)\nHỗ trợ sạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP58/IP59","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio\nSnapdragon Sound","special":"Cảm biến quang phổ màu, Laser AF, quang học Zeiss, lớp phủ ống kính Zeiss T*, đèn flash LED kép, chế độ toàn cảnh"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6e/7, 2 băng tần hoặc 3 băng tần, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"Đen: 159.7 x 142.3 x 4.3 mm (mở ra) và 159.7 x 72.6 x 9.2 mm (gấp lại)\nTrắng và Xanh: 159.7 x 142.3 x 4.55 mm (mở ra) và 159.7 x 72.6 x 9.7 mm (gấp lại)","weight":"217 g (Đen)\n226 g (Trắng và Xanh)","materials":"Gập kiểu quyển sổ, Kháng nước, bụi IP58/IP59+","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh lá","hex":"#4A6D49"},{"name":"Đen","hex":"#000000"},{"name":"Trắng","hex":"#F5F4F4"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Fold","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x-fold-5-sieu-nhe.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x-fold-5-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 598, now(), now()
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
  'vivo-x500-ultra', 'Vivo X500 Ultra', 'Vivo', 'X Series', 'Mới 2026', 'assets/images/phones/vivo/vivo-x500-ultra-minh-hoa.jpg',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, 2160Hz PWM, Dolby ","Qualcomm SM8975 Snapdragon 8 Elite Extreme • Pin Si/C Li-Ion 8000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":30950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":32750000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":34450000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":38950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 17, OriginOS 7","chipset":"Qualcomm SM8975 Snapdragon 8 Elite Extreme Gen 6 (2 nm)","cpu":"2x5.01 GHz Prime\n3x4.03 GHz Performance\n3x3.74 GHz Performance","gpu":"Adreno 850","ram":"12-16GB, LPDDR5X Ultra","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, 2160Hz PWM, Dolby Vision, HDR10+, HDR Vivid\n6.82 inches, QHD+ (1440 x 3168 pixel)\nMật độ điểm ảnh ~510 ppi","resolution":"1440 x 3168 pixel","glassProtection":"đang cập nhật!","rearCamera":"200 MP (góc rộng), PDAF, gimbal OIS\n200 MP (tele tiềm vọng), PDAF, OIS, 3.7x optical zoom, macro 3.4:1\n200 MP (góc siêu rộng), PDAF, OIS\nỐng kính zoom bổ sung:\n1. Ống kính 200mm, zoom quang học 2.35x, chống rung quang học OIS, thấu kính Zeiss.\n2. Ống kính 400mm, zoom quang học 4.7x, chống rung quang học OIS, thấu kính Zeiss.","rearVideo":"8K@30fps, 4K@24/30/60/120fps (10-bit Log, Dolby Vision HDR), 1080p@30/60/120/240fps, gyro-EIS, HDR10+","frontCamera":"50 MP ( góc rộng ), AF","frontVideo":"4K@30/60fps, 1080p@30/60fps, gyro-EIS, HDR"},"battery":{"capacity":"Si/C Li-Ion 8000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W\nSạc không dây 40W\nSạc ngược: 5W (dây) + Không dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"Tự động lấy nét bằng laser, cảm biến quang phổ màu, ống kính Zeiss, lớp phủ thấu kính Zeiss T*, đèn flash LED, chụp toàn cảnh, HDR, nhập LUT 3D"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"-","weight":"-","materials":"-","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x500-ultra-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x500-ultra-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 599, now(), now()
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
  'vivo-x-fold-6-5g', 'Vivo X Fold 6 5G', 'Vivo', 'X Fold', 'Mới 2026', 'assets/images/phones/vivo/vivo-x-fold-6-xanh.jpg',
  '["8.02 inches (màn chính) • Màn chính: Foldable LTPO AMOLED, 1 tỷ màu, 120Hz","MediaTek Dimensity 9500 Super • Pin Si/C Li-Ion 7000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":31050000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":34950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":38850000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":46550000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6 Fold","chipset":"MediaTek Dimensity 9500 Super (3 nm)","cpu":"1x4.21 GHz C1-Ultra\n3x3.5 GHz C1-Premium\n4x2.7 GHz C1-Pro","gpu":"Mali-G1 Ultra MC12","ram":"12-16GB, LPDDR5X Ultra 4 kênh","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"8.02 inches (màn chính)\n6.51 inches (màn phụ)","displayTech":"Màn chính: Foldable LTPO AMOLED, 1 tỷ màu, 120Hz, HDR10+, HDR Vivid, Dolby Vision\n8.02 inches, 2312 x 2504 pixels (~425 ppi)\nMàn phụ: LTPO AMOLED, 120Hz, HDR10+, Dolby Vision, 5000 nits (peak)\n6.51 inches, 1120 x 2528 pixels, tỷ lệ 20:9","resolution":"2312 x 2504 pixels (màn chính)\n1120 x 2528 pixels (màn phụ)","glassProtection":"đang cập nhật!","rearCamera":"200 MP, f/1.7 (góc rộng), 1/1.4\", PDAF, OIS\n50 MP, f/2.6, 70mm (tele tiềm vọng), 1/1.95\", 0.8µm, PDAF, OIS, zoom quang 3x\n50 MP, f/2.1, 16mm, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, PDAF","rearVideo":"8K@30fps, 4K@30/60fps, 1080p@30/60fps, gyro-EIS","frontCamera":"Màn chính: 20 MP, f/2.4, 21mm (góc rộng), 1/3.6\", 0.7µm\nMàn phụ: 20 MP, f/2.4, 21mm (góc rộng), 1/3.6\", 0.7µm","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 7000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc không dây 40W\nHỗ trợ sạc ngược không dây (5W)\nHỗ trợ sạc ngược dây"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP58/IP59","audio":"Không\nLoa kép stereo\n24-bit/192kHz Hi-Res audio","special":"Cảm biến quang phổ màu, Laser AF, quang học Zeiss, lớp phủ ống kính Zeiss T*, đèn flash LED kép, chế độ toàn cảnh"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6e/7, 2 băng tần hoặc 3 băng tần, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L1+L5), GLONASS","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"157.2 x 145.7 x 4.4 mm (mở ra) và 157.2 x 74.3 x 9.4 mm (gấp lại)\nXanh: 157.2 x 145.7 x 4.8 mm (mở ra) và 157.2 x 74.3 x 9.9 mm (gấp lại)","weight":"228g\n235g (Xanh)","materials":"Gập kiểu quyển sổ, Kháng nước, bụi IP58/IP59","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#2A5667"},{"name":"Đen","hex":"#242424"},{"name":"Trắng","hex":"#FFFFFF"},{"name":"Đen vàng","hex":"#817E6F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"X Fold","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x-fold-6-pin-khung.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x-fold-6-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 600, now(), now()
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
  'vivo-x-fold-3-pro-5g', 'Vivo X Fold 3 Pro 5G', 'Vivo', 'X Fold', 'Xách tay', 'assets/images/phones/vivo/vivo-x-fold-3-pro-den.jpg.webp',
  '["Màn chính: 8.03 inches • Màn chính: Samsung E7 Foldable LTPO AMOLED, 120H","Qualcomm SM8650-AB Snapdragon 8 Gen 3 • Pin Si-Ca 5.700 mAh"]'::jsonb, '[{"storage":"16/512 GB","price":34350000,"oldPrice":null,"discount":""},{"storage":"16 GB/1 TB","price":37850000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)","cpu":"1x3.3 GHz Cortex-X4\n3x3.2 GHz Cortex-A720\n2x3.0 GHz Cortex-A720\n2x2.3 GHz Cortex-A520","gpu":"Adreno 750","ram":"16GB, LPDDR5X","storage":"512GB, 1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"Màn chính: 8.03 inches\nMàn phụ: 6.53 inches","displayTech":"Màn chính: Samsung E7 Foldable LTPO AMOLED, 120Hz, HDR10+, Dolby Vision, 4500 nits (tối đa)\n8.03 inches, 2K (2200 x 2480 pixels)\nMàn phụ: AMOLED, 120Hz, HDR10+, Dolby Vision, 4500 nits (tối đa)\n6.53 inches, 1.5K (1172 x 2748 pixels)","resolution":"Màn chính: 2200 x 2480 pixels\nMàn phụ: 1172 x 2748 pixels","glassProtection":"đang cập nhật!","rearCamera":"50MP, f/1.7, 23mm (góc rộng), PDAF, Laser AF, OIS\n64MP, f/2.6, 70mm (tiềm vọng tele), PDAF, OIS, zoom quang 3x\n50 MP, f/2.0, 119˚ (góc siêu rộng), PDAF","rearVideo":"8K@30fps, 4K@30/60fps, 1080p@30/60fps, gyro-EIS","frontCamera":"Màn chính: 32 MP, f/2.4 (góc rộng)\nMàn phụ: 32 MP, f/2.4 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si-Ca 5.700 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W, sạc 1-100% trong 31 phút (QC)\nSạc không dây 50W\nHỗ trợ sạc ngươc không dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không\n24-bit/192kHz Hi-Res audio\nSnapdragon Sound","special":"Zeiss optics, Zeiss T* lens coating, Dual-LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6e/7, tri-band, Wi-Fi Direct","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC","gps":"GPS (L1+L5), GLONASS (G1), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"Khi mở ra: 160 x 142.4 x 5.2 mm\nKhi gấp lại: 160 x 72.6 x 11.2 mm","weight":"236 g","materials":"Điện thoại gập kiểu quyển sổ, Bản lề sợi carbon siêu bền","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#303339"},{"name":"Trắng","hex":"#FFFFFF"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Fold","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x-fold-3-pro-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x-fold-3-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 601, now(), now()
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
  'vivo-iqoo-13-pro-5g', 'Vivo iQOO 13 Pro 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-13-pro-minh-hoa.jpg.webp',
  '["6.78 inches • LTPO OLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (H","Snapdragon 8 Elite • Pin 6000 mAh"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":"đang cập nhật!","oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android, OriginOS","chipset":"Snapdragon 8 Elite","cpu":"Snapdragon 8 Elite","gpu":"Adreno 760","ram":"12-16GB","storage":"256GB-1TB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO OLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (HBM), 6000 nits (peak)\n6.78 inches, QHD+ (1440 x 3200 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~518 ppi","resolution":"1440 x 3200 pixels","glassProtection":"đang cập nhật!","rearCamera":"50MP (góc rộng), 1/1.3\", 1.2µm, multi-directional PDAF, OIS\n64MP (tele), PDAF, OIS, 3x optical zoom\n50MP (góc siêu rộng), AF","rearVideo":"8K, 4K, 1080p","frontCamera":"16 MP, f/2.5, (góc rộng)","frontVideo":"4K, 1080p"},"battery":{"capacity":"6000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc 120W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-13-pro-5g-sieu-cao-cap.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-13-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 602, now(), now()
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
  'vivo-iqoo-neo-9-racing-edition-5g', 'Vivo iQOO Neo 9 Racing Edition 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo-9-racing-edition-minh-hoa.jpg.webp',
  '["6.78 inches • LTPO OLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (H","Snapdragon 8s Gen 3 • Pin Sạc siêu nhanh 120W"]'::jsonb, '[{"storage":"Tiêu chuẩn","price":"đang cập nhật!","oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Snapdragon 8s Gen 3","cpu":"Snapdragon 8s Gen 3\n8 nhân\nGPU: Adreno 7xx","gpu":"Adreno 7xx","ram":"16GB, LPDDR5X","storage":"1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO OLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (HBM)\n6.78 inches, 1.5K (1260 x 2800 pixels)","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng)\nx MP","rearVideo":"8K, 4K, 1080p","frontCamera":"16 MP (góc rộng)","frontVideo":"1080p"},"battery":{"capacity":"Sạc siêu nhanh 120W","chargingPort":"Type-C","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-9-racing-edition-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-9-racing-edition-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 603, now(), now()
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
  'vivo-y19s-chinh-hang', 'Vivo Y19s Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y19s-chinh-hang-bac.jpg.webp',
  '["6.68 inches • IPS LCD, 90Hz, 1000 nits (HBM)","Unisoc Tiger T612 • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"4/128 GB","price":3250000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":3750000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":4050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Unisoc Tiger T612 (12 nm)","cpu":"2x1.8 GHz Cortex-A75\n6x1.8 GHz Cortex-A55","gpu":"Mali-G57","ram":"4-8GB","storage":"64-256GB, eMMC 5.1","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.68 inches","displayTech":"IPS LCD, 90Hz, 1000 nits (HBM)\n6.68 inches, HD+ (720 x 1608 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~264 ppi","resolution":"720 x 1608 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF\n0.08 MP (cảm biến phụ)","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/2.2","frontVideo":"có"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"IP64","audio":"3.5 mm\nLoa đơn","special":"Ring-LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band (2.4 GHz/5 GHz), Wi-Fi hotspot","bluetooth":"5.2, A2DP, LE","gps":"QZSS, GPS, GLONASS, GALILEO, BEIDOU","other":"Không"},"design":{"dimensions":"165.8 x 76.1 x 8.1 mm","weight":"198 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Bạc","hex":"#F2F2FD"},{"name":"Xanh","hex":"#B8D9E2"},{"name":"Đen","hex":"#212A39"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y19s-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y19s-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 604, now(), now()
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
  'vivo-iqoo-z9x-5g', 'Vivo iQOO Z9x 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9x-xanh.jpg.webp',
  '["6.72 inches • IPS LCD, 120Hz, 1000 nits (peak)","Qualcomm SM6450 Snapdragon 6 Gen 1 • Pin 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":3350000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":3750000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":4150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM6450 Snapdragon 6 Gen 1 (4 nm)","cpu":"4x2.2 GHz Cortex-A78\n4x1.8 GHz Cortex-A55","gpu":"Adreno 710","ram":"8-12GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.72 inches","displayTech":"IPS LCD, 120Hz, 1000 nits (peak)\n6.72 inches, Full HD+ (1080 x 2408 pixels)\nTỷ lệ 20:9 , mật độ phân giải ~393 ppi","resolution":"1080 x 2408 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K, 1080p, gyro-EIS","frontCamera":"8 MP, f/2.1 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nHỗ trợ sạc ngược có dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"3.5 mm","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"Không"},"design":{"dimensions":"165.7 x 76 x 8 mm","weight":"199 g","materials":"Khung nhựa vuông vức, Măt lưng nhựa phẳng; Màn hình phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#D0EAC1"},{"name":"Trắng","hex":"#E8E8E7"},{"name":"Đen","hex":"#2A2C2D"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9x-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9x-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 605, now(), now()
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
  'vivo-iqoo-neo-9-5g', 'Vivo iQOO Neo 9 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo-9-xanh.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits ","Qualcomm SM8550-AB Snapdragon 8 Gen 2 • Pin 5160 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":6450000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":7050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM8550-AB Snapdragon 8 Gen 2 (4 nm)","cpu":"1x3.2 GHz Cortex-X3\n2x2.8 GHz Cortex-A715\n2x2.8 GHz Cortex-A710\n3x2.0 GHz Cortex-A510","gpu":"Adreno 740","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (HBM)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), PDAF, OIS\n8 MP, f/2.2, 119˚ (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (wide)","frontVideo":"1080p@30fps"},"battery":{"capacity":"5160 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W\nSạc 1-40% trong 9 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC"},"design":{"dimensions":"163.5 x 75.7 x 8 mm (Đen, Xanh dương)\n163.5 x 75.7 x 8.3 mm (Đỏ trắng)","weight":"190 g ( Đỏ trắng)\n196 g (Đen, Xanh dương)","materials":"Vuông vức, Mặt lưng da (đỏ trắng)","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh dương","hex":"#C5DEFE"},{"name":"Đen","hex":"#383B41"},{"name":"Đỏ trắng","hex":"#D93F45"},{"name":"Trắng","hex":"#F1F1F1"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-9-hieu-nang-sieu-manh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-9-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 606, now(), now()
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
  'vivo-iqoo-neo-9s-pro-5g', 'Vivo iQOO Neo 9S Pro 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo-9s-pro-5g-mau-trang.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits ","MediaTek Dimensity 9300+ • Pin 5160 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":7650000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":8650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"MediaTek Dimensity 9300+ (4 nm)","cpu":"1x3.40 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.00 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (HBM)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), PDAF, OIS\n50 MP, f/2.0, 119˚ (góc siêu rộng), AF","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"5160 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W\nSạc 1-40% pin trong 9 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo\nÂm thanh Snapdragon Sound","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L5)","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"163.5 x 75.7 x 8 mm (Trắng, Đen)\n163.5 x 75.7 x 8.3 mm (Đỏ-Trắng)","weight":"196 g (Trắng, Đen)\n190 g (Đỏ-Trắng)","materials":"Khung nhựa vuông vức, Mặt lưng phẳng có bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#EBEBEB"},{"name":"Đen","hex":"#2D2D2F"},{"name":"Đỏ+trắng (da)","hex":"#D63D42"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-9s-pro-5g-global.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-9s-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 607, now(), now()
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
  'vivo-iqoo-neo-9s-pro-plus-5g', 'Vivo iQOO Neo 9S Pro Plus 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo9s-pro-plus-xanh-trang.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits ","Qualcomm SM8650-AB Snapdragon 8 Gen 3 • Pin 5500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":7650000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8150000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":8150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)","cpu":"1x3.3 GHz Cortex-X4\n3x3.2 GHz Cortex-A720\n2x3.0 GHz Cortex-A720\n2x2.3 GHz Cortex-A520","gpu":"Adreno 750","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1400 nits (HBM)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, IMX921, f/1.9 (góc rộng), PDAF, OIS\n50 MP, f/2.0, 119˚ (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W, 1-70% trong 17 phút, 1-100% trong 28 phút (QC)\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"đang cập nhật!","audio":"Không\nLoa kép Snapdragon Sound","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.53 x 75.68 x 7.99 mm (Đen, Trắng)\n163.53 x 75.68 x 8.34 mm (Xanh-Trắng)","weight":"198 g (Đen, Trắng)\n193 g ( Xanh-Trắng)","materials":"Khung nhựa phẳng, Mặt lưng giả kính (Đen, Trắng), giả da (Xanh-Trắng)","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh-Trắng","hex":"#505AAD"},{"name":"Trắng","hex":"#EDEDED"},{"name":"Đen","hex":"#373A3F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-9s-pro-plus-thiet-ke-noi-bat.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-9s-pro-plus-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 608, now(), now()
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
  'vivo-iqoo-neo-10-pro', 'Vivo iQOO Neo 10 Pro', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/iqoo-neo10-pro-cam.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits ","MediaTek Dimensity 9400 • Pin Si/C 6100 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":8350000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":8850000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8850000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":9350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"MediaTek Dimensity 9400 (3 nm)","cpu":"1x3.63 GHz Cortex-X925\n3x3.3 GHz Cortex-X4\n4x2.4 GHz Cortex-A720","gpu":"Immortalis-G925","ram":"12-16GB, LPDDR5X Ultra","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits (HBM), 4500 nits (peak)\n6.78 inches, 1.5k (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.56\", PDAF, OIS\n50 MP, f/2.0, 119˚ (góc siêu rộng), 1/2.76\", 0.64µm, AF","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C 6100 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W, 100W PPS+PD\nSạc 50% pin trong 15 ph (QC)\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo (loại đóng)","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, 2 băng tần","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC 5","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), NavIC (L1+L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"162.3 x 75.4 x 8.0 mm (Đen)\n162.3 x 75.4 x 8.1 mm (Cam, Trắng)","weight":"199 g (Đen)\n206 (Cam, Trắng)","materials":"Khung nhựa phẳng, Mặt lưng kính Satin AG cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#33383C"},{"name":"Cam","hex":"#E4753C"},{"name":"Trắng","hex":"#EBECF0"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-10-pro-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-10-pro-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 609, now(), now()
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
  'vivo-x100s-5g', 'Vivo X100s 5G', 'Vivo', 'X Series', 'Xách tay', 'assets/images/phones/vivo/vivo-x100s-xanh.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 120Hz, 3000 nits (tối đa)","MediaTek Dimensity 9300+ • Pin Li-Ion 5100 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":12250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":13650000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":14750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"MediaTek Dimensity 9300+ (4 nm)","cpu":"1x3.40 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.00 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 120Hz, 3000 nits (tối đa)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.6 (góc rộng), PDAF, Laser AF, OIS\n64 MP, f/2.6, 70mm (tiềm vọng tele), PDAF, OIS, zoom quang 3x\n50 MP, f/2.0, 15mm, 119˚ (góc siêu rộng), AF","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, Cinematic mode (1080p)","frontCamera":"32 MP, f/2.0, 20mm (góc siêu rộng), HDR","frontVideo":"1080p@30/60fps"},"battery":{"capacity":"Li-Ion 5100 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W\nSạc 1-50% pin trong 11 ph (QC)\nSạc ngược có dây"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP69/IP68","audio":"Không\nLoa kép stereo","special":"Zeiss optics, Zeiss T* lens coating, LED flash, panorama, HDR, 3D LUT import"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, LHDC","gps":"GPS (L1+L5), BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5), NavIC (L5), GLONASS","other":"NFC, Cổng hồng ngoại"},"design":{"dimensions":"163.1 x 75.8 x 7.8 mm","weight":"203 g","materials":"Khung kim loại vuông vức, Mặt lưng kính bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#95BDB5"},{"name":"Xám","hex":"#4A4B4F"},{"name":"Titanium","hex":"#B0ACA8"},{"name":"Trắng","hex":"#F5F5F5"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"X Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-x100s-5g-chip-sieu-manh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-x100s-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 610, now(), now()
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
  'vivo-iqoo-neo-11-5g', 'Vivo iQOO Neo 11 5G', 'Vivo', 'iQOO', 'Mới 2026', 'assets/images/phones/vivo/iqoo-neo11-xanh-duong.jpg',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, HDR10+","Qualcomm SM8750-AB Snapdragon 8 Elite • Pin Si/C Li-Ion 7500 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":12450000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":13550000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":13950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":14650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 16, OriginOS 6","chipset":"Qualcomm SM8750-AB Snapdragon 8 Elite (3 nm)","cpu":"2x4.32 GHz Oryon V2 Phoenix L\n6x3.53 GHz Oryon V2 Phoenix M","gpu":"Adreno 830","ram":"12-16GB, LPDDR5X Ultra 4 kênh","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, 2592Hz PWM, HDR10+\n6.82 inches, 2K (1440 x 3168 pixels)\nMật độ điểm ảnh ~510 ppi\nKính cường lực Rock + Lớp phủ chống phản xạ","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9 (góc rộng), 1/1.56\", PDAF, OIS\n8 MP, f/2.2, 119˚ (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 7500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 100W, 44W UFCS, 55W PD3.0/PPS\nHỗ trợ sạc ngược"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP68/IP69","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, hồng ngoại, OTG"},"design":{"dimensions":"163.4 x 76.7 x 8.1 mm","weight":"210 g (Đen)\n215 g (Trắng và Cam)\n216 g (Xanh dương)","materials":"Khung hợp kim nhôm phẳng, Mặt lưng sợi thủy tinh phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Cam","hex":"#FCA462"},{"name":"Xanh dương","hex":"#A9B9EA"},{"name":"Trắng","hex":"#F5F5F5"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2026',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-11-5g-gia-re.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-11-5g-mc","canonicalSource":"MobileCity","releaseYear":2026,"isNew2026":true}'::jsonb, true, false, 611, now(), now()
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
  'vivo-iqoo-z9-turbo-5g', 'Vivo iQOO Z9 Turbo 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9-turbo-xanh.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)","Qualcomm SM8635 Snapdragon 8s Gen 3 • Pin 6000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":5750000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":6750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM8635 Snapdragon 8s Gen 3 (4 nm)","cpu":"1x3.0 GHz Cortex-X4\n4x2.8 GHz Cortex-A720\n3x2.0 GHz Cortex-A520","gpu":"Adreno 735","ram":"12-16GB, LPDDR5X","storage":"256-512GB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc ngược có dây 7.5W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"163.72 x 75.88 x 7.98 mm","weight":"194.9 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#C0E3DF"},{"name":"Trắng","hex":"#E5E6EA"},{"name":"Đen","hex":"#232325"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9-turbo-snapdragon-8s-gen-3.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9-turbo-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 612, now(), now()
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
  'vivo-iqoo-z9-5g', 'Vivo iQOO Z9 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9-china-den.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)","Qualcomm Snapdragon 7 Gen 3 • Pin 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5850000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6250000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm Snapdragon 7 Gen 3 (4 nm)","cpu":"1x2.63 GHz Cortex-A715\n4x2.4 GHz Cortex-A715\n3x1.8 GHz Cortex-A510","gpu":"Adreno 720","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (tối đa)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on Display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc ngược 7.5W (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nTích hợp loa kép","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS, GALILEO, GLONASS, QZSS, BDS (B1I+B1c)","other":"NFC, cổng hồng ngoại"},"design":{"dimensions":"163.72 x 75.88 x 7.98 mm","weight":"194.6 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#2B2B2E"},{"name":"Xanh","hex":"#ADD0CE"},{"name":"Trắng","hex":"#E7E8EC"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9-5g-snapdragon-7-gen-3.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 613, now(), now()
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
  'vivo-iqoo-z9-turbo-plus', 'Vivo iQOO Z9 Turbo Plus', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9-turbo-plus-titan.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (peak)","MediaTek Dimensity 9300 Plus • Pin Pin 6400 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":6450000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":7650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"MediaTek Dimensity 9300 Plus (4 nm)","cpu":"1x3.4 GHz Cortex-X4\n3x2.85 GHz Cortex-X4\n4x2.0 GHz Cortex-A720","gpu":"Immortalis-G720 MC12","ram":"12-16GB","storage":"256-512GB, UFS 4.0","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 4500 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps, gyro-EIS"},"battery":{"capacity":"Pin 6400 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc ngược (dây) 7.5W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a+B2b), GALILEO (E1+E5a+E5b), QZSS (L1+L5), GLONASS, NavIC (L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8 mm","weight":"196 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#E9EAEF"},{"name":"Titan","hex":"#AFABA8"},{"name":"Đen","hex":"#2A2A2B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9-turbo-plus.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9-turbo-plus-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 614, now(), now()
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
  'vivo-iqoo-neo-10', 'Vivo iQOO Neo 10', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/iqoo-neo10-trang.jpg.webp',
  '["6.78 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits ","Qualcomm SM8650-AB Snapdragon 8 Gen 3 • Pin Si/C 6100 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":7450000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":8150000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":8850000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":9900000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)","cpu":"1x3.3 GHz Cortex-X4\n3x3.2 GHz Cortex-A720\n2x3.0 GHz Cortex-A720\n2x2.3 GHz Cortex-A520","gpu":"Adreno 750","ram":"12-16GB, LPDDR5X","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits (HBM), 4500 nits (peak)\n6.78 inches, 1.5k (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.56\", PDAF, OIS\n8 MP, f/2.2, 119˚ (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C 6100 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W, 100W PPS+PD\nSạc 50% pin trong 15 ph (QC)\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo (loại đóng)","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, 2 băng tần","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"162.3 x 75.4 x 8.0 mm (Đen - thủy tinh hữu cơ)\n162.3 x 75.4 x 8.1 mm (Cam, Trắng - kính Statin AK)","weight":"199 g (Đen - thủy tinh hữu cơ)\n206 g (Cam, Trắng - kính Statin AK)","materials":"Khung nhựa phẳng, Mặt lưng cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Cam","hex":"#DC6F2A"},{"name":"Trắng","hex":"#F5F5F5"},{"name":"Đen","hex":"#2D3236"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-10.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-10-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 615, now(), now()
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
  'vivo-iqoo-z10-turbo-pro', 'Vivo iQOO Z10 Turbo Pro', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z10-turbo-pro-cam.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR, 2000 nits (HBM), 4","Qualcomm SM8735 Snapdragon 8s Gen 4 • Pin Si/C Li-Ion 7000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":9450000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":10200000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":10950000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":11600000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8735 Snapdragon 8s Gen 4 (4 nm)","cpu":"1x3.21 GHz Cortex-X4\n3x3.01 GHz Cortex-A720\n2x2.80 GHz Cortex-A720\n2x2.01 GHz Cortex-A720","gpu":"Adreno 825","ram":"12-16GB, LPDDR5X Ultra (4 kênh)","storage":"256-512GB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR, 2000 nits (HBM), 4400 nits (peak)\n6.78 inches, 1.5K (1260 x 2800 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~453 ppi\nAlways-on display","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"16 MP f/2.5 (góc rộng), 1/3.0\", 1.0µm","frontVideo":"1080p@30fps, gyro-EIS"},"battery":{"capacity":"Si/C Li-Ion 7000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W, 100W PD, 100W PPS, sạc 100% trong 33 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay quang học dưới màn hình","waterDust":"IP65","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"6.0, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), BDS (B1I+B1C+B2a), GALILEO (E1+E5a), QZSS (L1+L5), GLONASS","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.7 x 75.9 x 8.1 mm","weight":"206 g","materials":"Khung nhựa phẳng, Mặt lưng nhựa cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Cam","hex":"#ED8C6B"},{"name":"Sa Mạc","hex":"#E5DCD0"},{"name":"Đen","hex":"#000000"},{"name":"Trắng","hex":"#E8E3E3"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z10-turbo-pro.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z10-turbo-pro-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 616, now(), now()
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
  'vivo-iqoo-neo-10-pro-plus', 'Vivo iQOO Neo 10 Pro Plus', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo10-pro-plus-xanh.jpg.webp',
  '["6.82 inches • LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits ","Qualcomm SM8750-AB Snapdragon 8 Elite • Pin Si/C Li-Ion 6800 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":10250000,"oldPrice":null,"discount":""},{"storage":"16/256 GB","price":11050000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":11050000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":11750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 15, OriginOS 5","chipset":"Qualcomm SM8750-AB Snapdragon 8 Elite (3 nm)","cpu":"2x4.32 GHz Oryon V2 Phoenix L\n6x3.53 GHz Oryon V2 Phoenix M","gpu":"Adreno 830","ram":"12-16GB, LPPDDR5X Ultra (4 kênh)","storage":"256GB-1TB, UFS 4.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.82 inches","displayTech":"LTPO AMOLED, 1 tỷ màu, 144Hz, HDR10+, 1800 nits (HBM), 4500 nits (peak)\n6.82 inches, 2K (1440 x 3168 pixels)\nMật độ điểm ảnh ~510 ppi","resolution":"1440 x 3168 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.9, 23mm (góc rộng), PDAF, OIS\n8 MP, f/2.2 (góc siêu rộng)","rearVideo":"8K, 4K, 1080p, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Si/C Li-Ion 6800 mAh","chargingPort":"Type-C","chargingTech":"Sạc siêu nhanh 120W, 100W PPS+PD\nSạc 70% pin trong 25 phút\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay siêu âm dưới màn hình","waterDust":"IP65","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM Nano","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6/7, băng tần kép","bluetooth":"5.4, A2DP, LE, aptX HD, aptX Adaptive, aptX Lossless, LHDC 5","gps":"GPS (L1+L5), GLONASS, BDS (B1I+B1c+B2a), GALILEO (E1+E5a), QZSS (L1+L5)","other":"NFC, hồng ngoại"},"design":{"dimensions":"163.8 x 76.6 x 8.2 mm (Đen)\n163.8 x 76.6 x 8.3 mm (Xanh dương, Trắng)","weight":"212 g (Đen)\n217 g (Xanh dương, Trắng)","materials":"Khung nhựa phẳng, Mặt lưng cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh dương","hex":"#677DC1"},{"name":"Trắng","hex":"#FFFFFF"},{"name":"Đen","hex":"#000000"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-10-pro-plus.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-10-pro-plus-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 617, now(), now()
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
  'vivo-y17-chinh-hang', 'Vivo Y17 Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y17-mau-xanh-duong-anh-dai-dien.jpg.webp',
  '["6.35 inches • IPS LCD, 16 triệu màu","Helio P35 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":"đang cập nhật!","oldPrice":null,"discount":""},{"storage":"4/128 GB","price":"đang cập nhật!","oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 9.0","chipset":"Helio P35","cpu":"4x2.3 GHz & 4x1.8 GHz","gpu":"PowerVR GE8320","ram":"4GB","storage":"64-128GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.35 inches","displayTech":"IPS LCD, 16 triệu màu\n6.35 inches, HD+ (720 x 1544 pixels)\nTỷ lệ 19.3:9","resolution":"720 x 1544 pixels","glassProtection":"đang cập nhật!","rearCamera":"13 MP, f/2.2, PDAF\n8 MP, f/2.2, 16mm (ultrawide)\n2 MP, f/2.4, (depth)","rearVideo":"1080p@30fps","frontCamera":"20 MP, f/2.0, (wide)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"microUSB","chargingTech":"Sạc nhanh 18W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5mm","special":"Đèn flash tự động\nChế độ chụp liên tục\nZoom kỹ thuật số\nBù phơi sáng\nPhát hiện khuôn mặt\nDải động cao (HDR)\nCài đặt ISO\nToàn cảnh\nChạm để lấy nét"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 b/g/n, Wi-Fi Direct","bluetooth":"5.0, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS","other":"Không"},"design":{"dimensions":"159.4 x 76.8 x 8.9 mm","weight":"190.5 g","materials":"Thanh + Cảm ứng, Mặt sau: Nhựa","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Xanh Dương","hex":"#045E7E"},{"name":"Tím","hex":"#80407A"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y17-chinh-hang-pin-5000mah-18w.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y17-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 618, now(), now()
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
  'vivo-iqoo-z9-lite-5g', 'Vivo iQOO Z9 Lite 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9-lite-5g-nau.jpg.webp',
  '["6.56 inches • IPS LCD, 90Hz, 840 nits (HBM)","Mediatek Dimensity 6300 • Pin Li-Ion 5000 mAh"]'::jsonb, '[{"storage":"4/128 GB","price":2850000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":3350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"Mediatek Dimensity 6300 (6 nm)","cpu":"2x2.4 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"4-6GB","storage":"128GB, eMMC 5.1","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.56 inches","displayTech":"IPS LCD, 90Hz, 840 nits (HBM)\n6.56 inches, HD+ (720 x 1612 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~269 ppi","resolution":"720 x 1612 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc 15W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"Vân tay cạnh bên","waterDust":"IP64","audio":"3.5 mm","special":"LED flash, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"FM radio"},"design":{"dimensions":"163.6 x 75.6 x 8.4 mm","weight":"185 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Nâu","hex":"#3F2F30"},{"name":"Xanh","hex":"#D0EAE9"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9-lite-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9-lite-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 619, now(), now()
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
  'vivo-y03-chinh-hang', 'Vivo Y03 Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y03-chinh-hang-xanh.jpg.webp',
  '["6.56 inches • IPS LCD, 90 Hz, 528 nits (tối đa)","MediaTek MT6769Z Helio G85 • Pin Li-ion 5000 mAh"]'::jsonb, '[{"storage":"4/64 GB","price":2950000,"oldPrice":null,"discount":""},{"storage":"4/128 GB","price":3250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch OS 14","chipset":"MediaTek MT6769Z Helio G85 (12nm)","cpu":"2x2.0 GHz Cortex-A75\n6x1.8 GHz Cortex-A55","gpu":"Mali-G52 MC2","ram":"4GB + 4GB (RAM ảo)\nLPDDR4X","storage":"64-128GB, eMMC5.1","availableStorage":"đang cập nhật!","externalMemory":"microSD"},"cameraDisplay":{"screenSize":"6.56 inches","displayTech":"IPS LCD, 90 Hz, 528 nits (tối đa)\n6.56 inches, HD+ (720 x 1612 pixels)\nKính cường lực CSG","resolution":"720 x 1612 pixels","glassProtection":"đang cập nhật!","rearCamera":"13 MP, f/2.2 (góc rộng)\n0.08 MP, f/3.0 (ống kính phụ)","rearVideo":"1080p@30fps, 720p@30fps","frontCamera":"5 MP, f/2.2\nChụp ảnh, Chụp đêm, Chân dung, Live photo","frontVideo":"Có"},"battery":{"capacity":"Li-ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP54","audio":"3.5 mm","special":"Chụp ảnh, Chụp đêm, Chân dung, Quay video, Toàn cảnh, Live Photo, Chuyển động chậm, Tua nhanh thời gian, Chế độ chuyên nghiệp, Tài liệu"},"connectivity":{"network":"4G LTE","sim":"2 Nano SIM + 1 micro SD","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band (2.4GHz / 5GHz)","bluetooth":"5.0","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"FM radio"},"design":{"dimensions":"163.6 x 75.6 x 8.4 mm","weight":"185 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa giả kính","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Xanh Biển Ngọc","hex":"#B8D2CA"},{"name":"Đen Tinh Vân","hex":"#2F383C"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y03-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y03-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 620, now(), now()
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
  'vivo-iqoo-z7i-5g', 'Vivo iQOO Z7i 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z7i-xanh.jpg.webp',
  '["6.51 inches • IPS LCD","Mediatek Dimensity 6020 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"4/128 GB","price":3250000,"oldPrice":null,"discount":""},{"storage":"6/128 GB","price":3250000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":3250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Origin OS Ocean","chipset":"Mediatek Dimensity 6020 (7 nm)","cpu":"12x2.2 GHz & 6x2.0 GHz","gpu":"Mali-G57 MC2","ram":"4-8GB\nLPDDR4x","storage":"128GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.51 inches","displayTech":"IPS LCD\n6.51 inches, HD+ (720 x 1600 pixels)","resolution":"720 x 1600 pixels","glassProtection":"đang cập nhật!","rearCamera":"13 MP, f/2.2 (góc rộng), PDAF\n2 MP, f/2.4 (macro)","rearVideo":"1080p@30fps","frontCamera":"5 MP, f/1.8 (góc rộng)","frontVideo":"có"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"Nano SIM, 2 SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE, aptX HD","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Có"},"design":{"dimensions":"164.1 x 75.6 x 8.2 mm","weight":"186 g","materials":"Khung nhựa, mặt lưng nhựa","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#A0C6EB"},{"name":"Đen","hex":"#292B30"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z7i-gia-re.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z7i-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 621, now(), now()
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
  'vivo-iqoo-z8x-5g', 'Vivo iQOO Z8x 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z8x-trang.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz, tỷ lệ 19.9:9","Snapdragon 6 Gen 1 • Pin Li-Po 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":3250000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":3250000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":3250000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Origin OS 3 (China)","chipset":"Snapdragon 6 Gen 1 (4 nm)","cpu":"4x2.21 GHz & 4x1.8 GHz","gpu":"Adreno 710","ram":"8-12GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz, tỷ lệ 19.9:9\n6.64 inches, Full HD+ (1080 x 2388 pixels)","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"LED dual-tone flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Có","bluetooth":"5.1","gps":"Có","other":"Có"},"design":{"dimensions":"164.6 x 75.8 x 9.1 mm","weight":"199.6 g","materials":"Khung nhựa, mặt lưng nhựa","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Trắng","hex":"#E8E8E8"},{"name":"Đen","hex":"#202122"},{"name":"Xanh","hex":"#92C6DD"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z8x-5g-snapdragon-6-gen-1.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z8x-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 622, now(), now()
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
  'vivo-y200t-5g', 'Vivo Y200t 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y200t-5g-xanh-ngoc-luc-bao.jpg.webp',
  '["6.72 inches • IPS LCD, 120Hz, 1000 nits (tối đa)","Qualcomm SM6450 Snapdragon 6 Gen 1 • Pin 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":3450000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":3800000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":4550000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":5230000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM6450 Snapdragon 6 Gen 1 (4 nm)","cpu":"4x2.2 GHz Cortex-A78\n4x1.8 GHz Cortex-A55","gpu":"Adreno 710","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.72 inches","displayTech":"IPS LCD, 120Hz, 1000 nits (tối đa)\n6.72 inches, Full HD+ (1080 x 2408 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~393 ppi","resolution":"1080 x 2408 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps","frontCamera":"8 MP, f/2.1 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nSạc 1-50% trong 35 ph (QC)\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm\nLoa kép stereo","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"Không"},"design":{"dimensions":"165.7 x 76 x 8 mm","weight":"199 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh Ngọc Bích","hex":"#2F4C4F"},{"name":"Xanh dương","hex":"#BCD7E9"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y200t-5g-snapdragon-6-gen-1.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y200t-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 623, now(), now()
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
  'vivo-y17s', 'Vivo Y17s', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y17s-tim.jpg.webp',
  '["6.56 inches • IPS LCD, 83% NTSC, 480 nits","MediaTek Helio G85 • Pin 5000mAh"]'::jsonb, '[{"storage":"6/128 GB","price":3550000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13; Funtouch 13","chipset":"MediaTek Helio G85 (12nm)","cpu":"2x2.0 GHz Cortex-A75\n6x1.8 GHz Cortex-A55","gpu":"Mali-G52 MC2","ram":"6GB, LPDDR4","storage":"128GB, eMMC 5.1","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.56 inches","displayTech":"IPS LCD, 83% NTSC, 480 nits\n6.56 inches, HD+ (720 x 1612 pixels)\nMật độ điểm ảnh 269 ppi","resolution":"720 x 1612 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng)\n2 MP, f/2.4 (bokeh)","rearVideo":"Có","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"Có"},"battery":{"capacity":"5000mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP54","audio":"3.5 mm","special":"Ảnh, Ảnh đêm, Chân dung, Video, 50MP, Toàn cảnh Panorama, Live Photo, Chuyển động chậm (Slo-mo), Time-Lapse, Tài liệu"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"2.4 GHz / 5 GHz","bluetooth":"5.0","gps":"GPS, BeiDou, GLONASS, Galileo, QZSS","other":"Có"},"design":{"dimensions":"163.74 × 75.43 × 8.09 mm","weight":"186g","materials":"Khung, mặt lưng nhựa, 2 nano SIMs + 1 microSD","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#ABAEE7"},{"name":"Xanh","hex":"#607167"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y17s-helio-g85.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y17s-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 624, now(), now()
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
  'vivo-y27s', 'Vivo Y27s', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y27s-den-do-tia-1.jpg.webp',
  '["6.64 inches • IPS LCD, 90Hz, 650 nits (tối đa)","Qualcomm SM6225 Snapdragon 680 4G • Pin Li-Ion 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":3750000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4400000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Funtouch 13","chipset":"Qualcomm SM6225 Snapdragon 680 4G (6 nm)","cpu":"4x2.4 GHz Kryo 265 Gold\n4x1.9 GHz Kryo 265 Silver","gpu":"Adreno 610","ram":"8GB + 8GB RAM ảo, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 90Hz, 650 nits (tối đa)\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nMật độ điểm ảnh ~395 ppi","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP54","audio":"3.5 mm","special":"Dual-LED dual-tone flash, HDR, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.0, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"NFC (tùy theo thị trường/khu vực)"},"design":{"dimensions":"164.1 x 76.2 x 8.2 mm","weight":"192 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen đỏ tía","hex":"#514043"},{"name":"Xanh lá","hex":"#ABDBD6"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y27s-snapdragon-680.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y27s-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 625, now(), now()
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
  'vivo-y78t-5g', 'Vivo Y78t 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y78t-5g-bac.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz","Qualcomm SM6450 Snapdragon 6 Gen 1 • Pin Li-Po 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":3750000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4100000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":4750000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Qualcomm SM6450 Snapdragon 6 Gen 1 (4 nm)","cpu":"4x2.2 GHz Cortex-A78\n4x1.8 GHz Cortex-A55","gpu":"Adreno 710","ram":"8-12GB, LPDDR4X","storage":"128-256GB, UFS2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nMật độ điểm ảnh ~395 ppi","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"Dual-LED dual-tone flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band, Wi-Fi Direct","bluetooth":"5.1, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS (L1), GLONASS (G1), BDS (B1c), GALILEO (E1), QZSS (L1)","other":"Không"},"design":{"dimensions":"164.6 x 75.8 x 9.1 mm","weight":"199.6 g","materials":"Khung nhựa vát phẳng, Mặt lưng nhựa bo cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Bạc","hex":"#E6E6E5"},{"name":"Đen","hex":"#23262B"},{"name":"Xanh","hex":"#95BFD1"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y78t-5g-snapdragon-6-gen-1.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y78t-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 626, now(), now()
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
  'vivo-iqoo-z7x-5g', 'Vivo iQOO Z7x 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z7x-xanh.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz, tỷ lệ 19.9:9","Qualcomm SM6375 Snapdragon 695 5G • Pin Li-Po 6000 mAh"]'::jsonb, '[{"storage":"6/128 GB","price":4250000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":4580000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":4910000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Qualcomm SM6375 Snapdragon 695 5G (6 nm)","cpu":"2x2.2 GHz & 6x1.7 GHz","gpu":"Adreno 619","ram":"6-8GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz, tỷ lệ 19.9:9\n6.64 inches, Full HD+ (1080 x 2388 pixels)","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng) PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nSạc 1-70% trong 34 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"Dual-LED dual-tone flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band, Wi-Fi Direct","bluetooth":"5.1, A2DP, LE, aptX HD","gps":"GPS (L1), GLONASS (G1), BDS (B1I+B1c), GALILEO (E1), QZSS (L1)","other":"Không"},"design":{"dimensions":"164.6 x 75.8 x 9.1 mm","weight":"205 g","materials":"Khung nhựa, mặt lưng nhựa, Mặt trước kính","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#B8DCF1"},{"name":"Đen","hex":"#222325"},{"name":"Cam","hex":"#F38C1F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z7x-pin-trau-sac-sieu-nhanh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z7x-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 627, now(), now()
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
  'vivo-y77t-5g', 'Vivo Y77t 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y77t-vang.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz, HDR10","Mediatek Dimensity 7020 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":4950000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":4950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Mediatek Dimensity 7020 (6 nm)","cpu":"2x2.2 GHz & 6x2.0 GHz","gpu":"IMG BXM","ram":"8-12GB, LPDDR4X","storage":"256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz, HDR10\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nTỷ lệ so với mặt trước 86,4%","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE, aptX HD","gps":"GPS (L1), GLONASS (G1), BDS (B1I), GALILEO (E1), QZSS (L1)","other":"Không"},"design":{"dimensions":"164.1 x 76.2 x 8 mm","weight":"190 g","materials":"Vuông vức, Khung và mặt lưng nhựa","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng phượng hoàng","hex":"#FDDEC9"},{"name":"Xanh ngọc sứ","hex":"#B8D8C8"},{"name":"Đen bóng đêm","hex":"#2C2D30"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y77t-dimensity-7020.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y77t-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 628, now(), now()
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
  'vivo-v19-chinh-hang', 'Vivo V19 Chính hãng', 'Vivo', 'V Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-v19-anh-dai-dien.jpg.webp',
  '["6.44 inches • Super AMOLED, HDR","Snapdragon 712 • Pin Li-Po 4500 mAh"]'::jsonb, '[{"storage":"8/126 GB","price":5000000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":5000000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 10","chipset":"Snapdragon 712 (10 nm)","cpu":"2x2.3 GHz & 6x1.7 GHz","gpu":"Adreno 616","ram":"8GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.44 inches","displayTech":"Super AMOLED, HDR\n6.44 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"48 MP, f/1.8, (góc rộng), 1/2.0\", 0.8µm, PDAF\n8 MP, f/2.2, 13mm (góc siêu rộng), 1/4.0\", 1.12µm\n2 MP, f/2.4, (cận cảnh)\n2 MP, f/2.4, (chân dung)","rearVideo":"4K@30fps, 1080p@30/60fps; 1080p@30fps","frontCamera":"32 MP, f/2.1, 23mm (góc rộng), 1/2.8\", 0.8µm\n8 MP, f/2.3, 17mm (góc cực rộng)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-Po 4500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 33W\nSạc 54% pin trong 30 phút"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5mm","special":"LED flash, HDR, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n, dual-band, Wi-Fi Direct","bluetooth":"5.0, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS","other":"Không"},"design":{"dimensions":"159.6 x 75 x 8.5 mm","weight":"186.5g","materials":"Thanh + Cảm ứng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Đen","hex":"#030404"},{"name":"Trắng bạc","hex":"#D7E8F8"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"V Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-v19-chinh-hang-snapdragon-712.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-v19-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 629, now(), now()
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
  'vivo-iqoo-z7', 'Vivo iQOO Z7', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z7-cam.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz, HDR10","Qualcomm Snapdragon 782G • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5150000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":5810000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6470000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Qualcomm Snapdragon 782G (6 nm)","cpu":"1x2.7 GHz & 3x2.4 GHz & 4x1.8 GHz","gpu":"Adreno 642L","ram":"8-12GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz, HDR10\n6.64 inches, Full HD+ (1080 x 2388 pixels)","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8 (góc rộng), PDAF, OIS\n2 MP, f/2.4, (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"Dual-LED dual-tone flash, HDR, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band, Wi-Fi Direct","bluetooth":"5.2, A2DP, LE, aptX HD","gps":"GPS, GLONASS, GALILEO, BDS","other":"NFC"},"design":{"dimensions":"164.6 x 75.8 x 8.8 mm","weight":"201.5 g","materials":"Khung nhựa, mặt lưng nhựa, Mặt trước kính","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Cam","hex":"#F29226"},{"name":"Xanh","hex":"#8BBFE9"},{"name":"Đen","hex":"#3F4553"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z7-man-hinh-sac-net.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z7-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 630, now(), now()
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
  'vivo-y300-pro-5g', 'Vivo Y300 Pro 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y300-pro-titan.jpg.webp',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, 800 nits (typ), 1300 ni","Qualcomm SM6450 Snapdragon 6 Gen 1 • Pin 6500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5250000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":5600000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6300000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Qualcomm SM6450 Snapdragon 6 Gen 1 (4 nm)","cpu":"4x2.2 GHz Cortex-A78\n4x1.8 GHz Cortex-A55","gpu":"Adreno 710","ram":"8-12GB, LPDDR4X","storage":"128-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, 800 nits (typ), 1300 nits (HBM) 5000 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nTỷ lệ 19.9:9, mật độ điểm ảnh ~388 ppi\nAlways-on Display","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS","frontCamera":"32 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"6500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP65","audio":"Không","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Hồng ngoại"},"design":{"dimensions":"163.4 x 76.4 x 7.7 mm","weight":"194 g","materials":"Khung viền nhựa cong nhẹ, Mặt lưng kính bo cong nhẹ","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Titan","hex":"#8E8B8A"},{"name":"Đen","hex":"#303136"},{"name":"Xanh","hex":"#9CD5D7"},{"name":"Trắng","hex":"#EDEDEE"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y300-pro-5g-pin-6500mAh-sac-80W.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y300-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 631, now(), now()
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
  'vivo-y100i-5g', 'Vivo Y100i 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y100i-dai-dien-ro-ri-hong.jpg.webp',
  '["6.64 inches • IPS LCD, tốc độ lấy mẫu cảm ứng 240Hz","Mediatek Dimensity 6020 • Pin Li-Po 5000mAh"]'::jsonb, '[{"storage":"12/512 GB","price":5350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Mediatek Dimensity 6020 (7 nm)","cpu":"2x 2.2 GHz Cortex-A76\n6x 2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"12GB, LPDDR4X","storage":"512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, tốc độ lấy mẫu cảm ứng 240Hz\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nTỷ lệ 19.9:9, mật độ điểm ảnh ~395 ppi","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), AF, zoom kỹ thuật số 10x\n2 MP, f/2.4 (AI)","rearVideo":"1080p, 720p","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p, 720p"},"battery":{"capacity":"Li-Po 5000mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"Có"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Hồng","hex":"#F9E7EC"},{"name":"Xanh","hex":"#D6F0F7"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y100i-5g-bo-nho-cao.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y100i-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 632, now(), now()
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
  'vivo-y35m-plus-5g', 'Vivo Y35m Plus 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y35m-plus-xanh.jpg.webp',
  '["6.64 inches • IPS LCD, 550 nits (typ)","MediaTek Dimensity 6020 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5450000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6128000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"MediaTek Dimensity 6020 (7 nm)","cpu":"2x2.2 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"8GB, PDDR4X","storage":"128-256GB, UFS2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 550 nits (typ)\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nMật độ điểm ảnh ~395 ppi","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\nCamera phụ: VGA","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"LED flash"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE, aptX HD","gps":"GPS (L1), GLONASS (G1), BDS (B1I), GALILEO (E1), QZSS (L1)","other":"Không"},"design":{"dimensions":"164.1 x 76.2 x 8.1 mm","weight":"190 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa giả kính","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#C8E3CF"},{"name":"Đen","hex":"#343843"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y35m-plus-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y35m-plus-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 633, now(), now()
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
  'vivo-iqoo-z9s-5g', 'Vivo iQOO Z9s 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z9s-quoc-te-xanh.jpg.webp',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1800 nits (peak","MediaTek Dimensity 7300 • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5450000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6050000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14\n(Được hỗ trợ cập nhật 2 bản Android chính)","chipset":"MediaTek Dimensity 7300 (4 nm)","cpu":"4x2.5 GHz Cortex-A78\n4x2.0 GHz Cortex-A55","gpu":"Mali-G615 MC2","ram":"8-12GB","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1800 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nTỷ lệ 19.9:9, mật độ điểm ảnh ~388 ppi\nKính bảo vệ: Schott Xensation","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nSạc ngược 7.5W (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nLoa kép, 24-bit/192kHz Hi-Res audio","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"FM radio"},"design":{"dimensions":"163.7 x 75 x 7.5 mm","weight":"180 g (Xám)\n182 g (Xanh)","materials":"Khung nhựa cong, Mặt lưng nhựa cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#C2D1C7"},{"name":"Xám","hex":"#73706F"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z9s-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z9s-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 634, now(), now()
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
  'vivo-y35-plus-5g', 'Vivo Y35 Plus 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y35-plus-tim-tinh-van.jpg.webp',
  '["6.64 inches • IPS LCD, 550 nits (typ)","MediaTek Dimensity 6020 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"6/128 GB","price":5660000,"oldPrice":null,"discount":""},{"storage":"8/128 GB","price":5660000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":5990000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":7660000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"MediaTek Dimensity 6020 (7 nm)","cpu":"2x2.2 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"6-12GB, PDDR4X","storage":"128-256GB, UFS2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 550 nits (typ)\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nMật độ điểm ảnh ~395 ppi","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\nCamera phụ: VGA","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 15W"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"LED flash"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE, aptX HD","gps":"GPS (L1), GLONASS (G1), BDS (B1I), GALILEO (E1), QZSS (L1)","other":"Không"},"design":{"dimensions":"164.1 x 76.2 x 8.1 mm","weight":"190 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa giả kính","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím tinh vân","hex":"#E5D2DD"},{"name":"Xanh hồ muối","hex":"#D1F0EB"},{"name":"Đen ngôi sao","hex":"#494F5B"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y35-plus-dimensity-6020.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y35-plus-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 635, now(), now()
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
  'vivo-y28-chinh-hang', 'Vivo Y28 Chính hãng', 'Vivo', 'Y Series', 'Chính hãng', 'assets/images/phones/vivo/vivo-y28-chinh-hang-vang.jpg.webp',
  '["6.68 inches • IPS LCD, 90Hz, 1000 nits (tối đa)","MediaTek Helio G85 • Pin Li-Ion 6000 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":5750000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":6450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14","chipset":"MediaTek Helio G85 (12 nm)","cpu":"2x2.0 GHz Cortex-A75\n6x1.8 GHz Cortex-A55","gpu":"Mali-G52 MC2","ram":"8GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.68 inches","displayTech":"IPS LCD, 90Hz, 1000 nits (tối đa)\n6.68 inches, HD+ (720 x 1608 Pixels)\nKính cường lực CSG","resolution":"720 x 1608 Pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP (góc rộng)\n2 MP (phụ)","rearVideo":"1080p@30fps, 720p@30fps","frontCamera":"8 Mp (góc rộng)","frontVideo":"1080p@30fps, 720p@30fps"},"battery":{"capacity":"Li-Ion 6000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nTiết kiệm pin, Siêu tiết kiệm pin"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP64","audio":"3.5 mm\nLoa kép","special":"LED flash, panorama"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi hotspot, Dual-band (2.4 GHz/5 GHz)","bluetooth":"5.0","gps":"QZSS, GPS, GLONASS, GALILEO, BEIDOU","other":"Có"},"design":{"dimensions":"165.7 x 76 x 7.99 mm (Xanh)\n165.7 x 76 x 8.09 mm (Vàng)","weight":"199 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa phẳng","releaseDate":"đang cập nhật!","variantNote":"Chính hãng VN"}}'::jsonb, '[{"name":"Vàng","hex":"#FAE2D6"},{"name":"Xanh","hex":"#284148"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'official_vn', 'Chính hãng', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y28-chinh-hang.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y28-chinh-hang-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 636, now(), now()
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
  'vivo-iqoo-neo-8-5g', 'Vivo iQOO Neo 8 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-neo-8-do.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 144Hz, HDR10, 1300 nits (tối đ","Qualcomm SM8475 Snapdragon 8+ Gen 1 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":5950000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":6450000,"oldPrice":null,"discount":""},{"storage":"16/512 GB","price":6950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Funtouch 13\nHoặc OriginOS 3 (China)","chipset":"Qualcomm SM8475 Snapdragon 8+ Gen 1 (4 nm)","cpu":"1x3.0 GHz & 3x2.5 GHz & 4x1.8 GHz","gpu":"Adreno 730","ram":"12-16GB, LPDDR5","storage":"256-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 144Hz, HDR10, 1300 nits (tối đa)\n6.78 inches, 1.5K+ (1260 x 2800 pixels), tỷ lệ 20:9\nDiện tích 111.0 cm2 chiếm ~87.5% mặt trước","resolution":"1260 x 2800 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.88 (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"8K@30fps, 4K@30/60fps, 1080p@30/60fps, gyro-EIS","frontCamera":"16 MP, f/2.45 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 120W\nSạc 50% trong 9 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không\nLoa kép stereo\nSnapdragon Sound","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE, aptX HD, aptX Adaptive","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"NFC, hồng ngoại"},"design":{"dimensions":"164.7 x 77 x 8.5 mm","weight":"192 g","materials":"Khung nhựa, Mặt lưng nhựa/da","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đỏ","hex":"#DA4437"},{"name":"Xanh","hex":"#90BCB9"},{"name":"Đen","hex":"#292C31"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-neo-8-gia-re.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-neo-8-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 637, now(), now()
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
  'vivo-iqoo-z8-5g', 'Vivo iQOO Z8 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z8-xanh.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz, tỷ lệ 19.9:9","MediaTek Dimensity 8200 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":6150000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":6150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"MediaTek Dimensity 8200 (4 nm)","cpu":"1x3.1 GHz & 3x3.0 GHz & 4x2.0 GHz","gpu":"Mali-G610 MC6","ram":"8-12GB, LPDDR5","storage":"256-512GB, UFS 3.1","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz, tỷ lệ 19.9:9\n6.64 inches, Full HD+ (1080 x 2388 pixels)","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8 (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc 120W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"Dual-LED dual-tone flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE, aptX HD","gps":"GPS, GLONASS, GALILEO, BDS","other":"NFC"},"design":{"dimensions":"164.6 x 75.8 x 8.8 mm","weight":"200 g","materials":"Khung nhựa, mặt lưng nhựa","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#80AABD"},{"name":"Đen","hex":"#111213"},{"name":"Trắng","hex":"#E6E6E5"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z8-5g-dimensity-8200.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z8-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 638, now(), now()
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
  'vivo-y200-5g', 'Vivo Y200 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y200-5g-vang.jpg.webp',
  '["6.67 inches • AMOLED, 120Hz, 800 nits (tối da)","Qualcomm SM4375 Snapdragon 4 Gen 1 • Pin Li-Po 4800 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":6450000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Funtouch 13","chipset":"Qualcomm SM4375 Snapdragon 4 Gen 1 (6 nm)","cpu":"2x2.0 GHz Cortex-A78\n6x1.8 GHz Cortex-A55","gpu":"Adreno 619","ram":"8GB","storage":"128GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 120Hz, 800 nits (tối da)\n6.67 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~395 ppi","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8 (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"16 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 4800 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W\nSạc 1-50% trong 28 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay trong màn hình","waterDust":"IP54","audio":"Không\nÂm thanh 24-bit/192kHz","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.1, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Không"},"design":{"dimensions":"162.4 x 74.9 x 7.7 mm","weight":"190 g","materials":"Khung nhựa vuông vức, Mặt lưng và mặt trước bằng kính","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng Sa Mạc","hex":"#ECD4C1"},{"name":"Xanh Rừng Sâu","hex":"#454A43"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y200-5g.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y200-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 639, now(), now()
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
  'vivo-s17e-5g', 'Vivo S17e 5G', 'Vivo', 'S Series', 'Xách tay', 'assets/images/phones/vivo/vivo-s17e-vang.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10, 1300 nits (tối đ","Mediatek Dimensity 7200 • Pin Li-Po 4600 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":6950000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7610000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":8270000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"Mediatek Dimensity 7200 (4 nm)","cpu":"2x2.8 GHz & 6x2 GHz","gpu":"Mali-G610 MC4","ram":"8-12GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10, 1300 nits (tối đa)\n6.78 inches, Full HD+ (1080 x 2400 pixels), tỷ lệ 20:9","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8 (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps","frontCamera":"16 MP, f/2.5 (góc rộng), HDR","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 4600 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 66W\nSạc 50% trong 20 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay trong màn hình","waterDust":"đang cập nhật!","audio":"Không\nÂm thanh 24-bit/192kHz","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE, aptX HD","gps":"GPS, GLONASS, GALILEO, BDS, NavIC","other":"NFC"},"design":{"dimensions":"164.2 x 74.9 x 7.4 mm","weight":"178 g","materials":"Khung nhựa, Mặt lưng kính, màn hình cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng","hex":"#F9EDD2"},{"name":"Xanh","hex":"#71C5D3"},{"name":"Đen","hex":"#121212"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s17e-dimensity-7200.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s17e-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 640, now(), now()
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
  'vivo-s15e', 'Vivo S15e', 'Vivo', 'S Series', 'Xách tay', 'assets/images/phones/vivo/vivo-s15e-mau-den-2.jpg.webp',
  '["6.44 inches • AMOLED, 16 triệu màu, 90Hz, HDR10+","Exynos 1080 • Pin Li-Po 4700 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":7050000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7050000,"oldPrice":null,"discount":""},{"storage":"12/256 GB","price":7050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 11, Origin OS Ocean","chipset":"Exynos 1080 (5 nm)","cpu":"1x2.8 GHz & 3x2.6 GHz & 4x2.0 GHz","gpu":"Mali-G78 MP10","ram":"8-12GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"Không hỗ trợ"},"cameraDisplay":{"screenSize":"6.44 inches","displayTech":"AMOLED, 16 triệu màu, 90Hz, HDR10+\n6.44 inches, FullHD+, 1080 x 2404 pixels","resolution":"1080 x 2404 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), PDAF\n8 MP, f/2.2, (góc siêu rộng)\n2 MP, f/2.4, (macro)\nQuay video: 4K@30fps, 1080p@30fps, gyro-EIS","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS","frontCamera":"16 MP, f/2.0, (góc rộng)\nQuay video: 1080p@30fps","frontVideo":"đang cập nhật!"},"battery":{"capacity":"Li-Po 4700 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 66W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"LED flash, HDR, panorama\nQuay phim: 4K@30fps, 1080p@30fps"},"connectivity":{"network":"4G LTE","sim":"2 SIM, NANO SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band, Wi-Fi Direct, hotspot","bluetooth":"5.2, A2DP, LE, aptX HD","gps":"A-GPS, GLONASS, GALILEO, BDS, QZSS","other":"NFC"},"design":{"dimensions":"159.7 x 73.6 x 10.3 mm","weight":"190 g","materials":"Thanh + Cảm ứng","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Đen","hex":"#21242B"},{"name":"Xanh","hex":"#88DCDD"},{"name":"Vàng hồng","hex":"#F9F0EA"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s15e.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s15e-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 641, now(), now()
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
  'vivo-iqoo-z7-pro-5g', 'Vivo iQOO Z7 Pro 5G', 'Vivo', 'iQOO', 'Xách tay', 'assets/images/phones/vivo/vivo-iqoo-z7-pro-xanh.jpg.webp',
  '["6.78 inches • AMOLED,1 tỷ màu, 120Hz, HDR10+, 1300 nits (tối đ","Mediatek Dimensity 7200 • Pin Li-Po 4600 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":7050000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7050000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Funtouch 13","chipset":"Mediatek Dimensity 7200 (4 nm)","cpu":"2x2.8 GHz & 6x 2.0 GHz","gpu":"Mali-G610 MC4","ram":"8GB","storage":"128-256GB","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED,1 tỷ màu, 120Hz, HDR10+, 1300 nits (tối đa)\n6.78 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9; Asahi Glass","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8, 26mm (góc rộng), PDAF\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 4600 mAh","chargingPort":"Type-C","chargingTech":"Sac nhanh 66W\nSạc 50% pin trong 22 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP52","audio":"Không\nÂm thanh 24-bit/192kHz","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS","other":"Không"},"design":{"dimensions":"164.1 x 74.8 x 7.4 mm","weight":"175 g","materials":"Khung nhựa, Hai mặt kính trước/sau","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#78CBDB"},{"name":"Đen","hex":"#232323"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"iQOO","specsSource":["https://mobilecity.vn/dien-thoai/vivo-iqoo-z7-pro-5g-sac-sieu-nhanh.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-iqoo-z7-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 642, now(), now()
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
  'vivo-t2-pro-5g', 'Vivo T2 Pro 5G', 'Vivo', 'T Series', 'Xách tay', 'assets/images/phones/vivo/vivo-t2-pro-vang.jpg.webp',
  '["6.78 inches • AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1300 nits (tối ","Mediatek Dimensity 7200 • Pin Li-Ion 4600 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":7050000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7350000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Funtouch 13","chipset":"Mediatek Dimensity 7200 (4 nm)","cpu":"2x2.8 GHz Cortex-A715\n6x2.0 GHz Cortex-A510","gpu":"Mali-G610 MC4","ram":"8GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.78 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, HDR10+, 1300 nits (tối đa)\n6.78 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~388 ppi","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8, 26mm (góc rộng), PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps, gyro-EIS","frontCamera":"16 MP, f/2.5 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 4600 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 66W\nSạc 1-50% pin trong 22 ph"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay trong màn hình","waterDust":"đang cập nhật!","audio":"Không","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band","bluetooth":"5.3, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS, QZSS","other":"Không"},"design":{"dimensions":"164.1 x 74.8 x 7.4 mm","weight":"175 g","materials":"Khung nhựa, mặt lưng kính, Màn hình cong","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Vàng","hex":"#FBF7EB"},{"name":"Đen","hex":"#232323"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"T Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-t2-pro-dimensity-7200.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-t2-pro-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 643, now(), now()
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
  'vivo-y78m-5g', 'Vivo Y78m 5G', 'Vivo', 'Y Series', 'Xách tay', 'assets/images/phones/vivo/vivo-y78m-xanh.jpg.webp',
  '["6.64 inches • IPS LCD, 120Hz, HDR10","MediaTek Dimensity 7020 • Pin Li-Po 5000 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":7150000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, OriginOS 3","chipset":"MediaTek Dimensity 7020 (6 nm)","cpu":"2x2.2 GHz & 6x2.0 GHz","gpu":"IMG BXM","ram":"12GB, LPDDR4X","storage":"256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"đang cập nhật!"},"cameraDisplay":{"screenSize":"6.64 inches","displayTech":"IPS LCD, 120Hz, HDR10\n6.64 inches, Full HD+ (1080 x 2388 pixels)\nTỷ lệ 19.9:9","resolution":"1080 x 2388 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng)\n2 MP, f/2.4 (độ sâu)","rearVideo":"1080p@30fps","frontCamera":"8 MP, f/2.0 (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 5000 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 44W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"3.5 mm","special":"LED flash, HDR, panorama"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Có","bluetooth":"5.3","gps":"AGPS","other":"Có"},"design":{"dimensions":"164.06 x 76.17 x 7.98 mm","weight":"190 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Xanh","hex":"#A2CCE3"},{"name":"Đen","hex":"#2C2D30"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"Y Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-y78m-5g-chip-dimensity-7020.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-y78m-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 644, now(), now()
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
  'vivo-s18e-5g', 'Vivo S18e 5G', 'Vivo', 'S Series', 'Xách tay', 'assets/images/phones/vivo/vivo-s18e-tim.jpg.webp',
  '["6.67 inches • AMOLED, 120Hz, 1800 nits (peak)","Mediatek Dimensity 7200 • Pin 4800 mAh"]'::jsonb, '[{"storage":"12/256 GB","price":7250000,"oldPrice":null,"discount":""},{"storage":"12/512 GB","price":7650000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, OriginOS 4","chipset":"Mediatek Dimensity 7200 (4 nm)","cpu":"2x2.8 GHz Cortex-A715\n6x2.0 GHz Cortex-A510","gpu":"Mali-G610 MC4","ram":"12 GB, LPDDR4X","storage":"256-512GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.67 inches","displayTech":"AMOLED, 120Hz, 1800 nits (peak)\n6.67 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh~395 ppi","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 0.65µm, PDAF, OIS\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30fps, 1080p@30fps","frontCamera":"16 MP, f/2.0, (góc rộng)","frontVideo":"1080p@30fps"},"battery":{"capacity":"4800 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W\nHỗ trợ sạc ngược (dây)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP54","audio":"Không","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac/6, dual-band, Wi-Fi Direct","bluetooth":"5.3, A2DP, LE, aptX HD","gps":"GPS, GALILEO, GLONASS, QZSS, BDS","other":"NFC"},"design":{"dimensions":"162.4 x 74.9 x 7.7 mm","weight":"193 g","materials":"Khung nhựa vuông vức, Kháng nước, bụi IP54","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#ACA7D2"},{"name":"Trắng","hex":"#F0F0F0"},{"name":"Đen","hex":"#242527"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"S Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-s18e-5g-dimensity-7200.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-s18e-5g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 645, now(), now()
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
  'vivo-t2-4g', 'Vivo T2 4G', 'Vivo', 'T Series', 'Xách tay', 'assets/images/phones/vivo/vivo-t2-4g-russia-tim.jpg.webp',
  '["6.62 inches • AMOLED, 120Hz","Mediatek MT8781 Helio G99 • Pin Li-Po 4600 mAh"]'::jsonb, '[{"storage":"8/256 GB","price":7320000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 13, Funtouch 13","chipset":"Mediatek MT8781 Helio G99 (6nm)","cpu":"2x2.2 GHz Cortex-A76\n6x2.0 GHz Cortex-A55","gpu":"Mali-G57 MC2","ram":"8GB","storage":"256GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC\nDùng chung với khe SIM 2"},"cameraDisplay":{"screenSize":"6.62 inches","displayTech":"AMOLED, 120Hz\n6.62 inches, Full HD+ (1080 x 2400 pixels)\nTỷ lệ 20:9, mật độ điểm ảnh ~398 ppi\nSchott Xensation Up","resolution":"1080 x 2400 pixels","glassProtection":"đang cập nhật!","rearCamera":"64 MP, f/1.8 (wide), PDAF, OIS\n2 MP, f/2.4 (macro)\n2 MP, f/2.4 (độ sâu)","rearVideo":"4K@30/60fps, 1080p@30fps, gyro-EIS","frontCamera":"32 MP, f/2.0 (góc rộng), HDR","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Po 4600 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 66W\nSạc 1-50% trong 19 ph (QC)"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"Không","special":"Ring-LED flash, panorama, HDR"},"connectivity":{"network":"4G LTE","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, dual-band, Wi-Fi Direct","bluetooth":"5.2, A2DP, LE","gps":"GPS, GLONASS, GALILEO, BDS","other":"NFC"},"design":{"dimensions":"162.5 x 75.8 x 7.7 mm","weight":"186 g","materials":"Khung nhựa vuông vức, Mặt lưng nhựa giả kính","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Tím","hex":"#E5D8F7"},{"name":"Xanh","hex":"#20F1D5"},{"name":"Đen","hex":"#353841"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"T Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-t2-russia-4g-helio-g99.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-t2-4g-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 646, now(), now()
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
  'vivo-t3-pro-5g-global', 'Vivo T3 Pro 5G Global', 'Vivo', 'T Series', 'Xách tay', 'assets/images/phones/vivo/vivo-t3-pro-cam.jpg.webp',
  '["6.77 inches • AMOLED, 1 tỷ màu, 120Hz, 4500 nits (peak)","Qualcomm SM7550-AB Snapdragon 7 Gen 3 • Pin Li-Ion 5500 mAh"]'::jsonb, '[{"storage":"8/128 GB","price":7350000,"oldPrice":null,"discount":""},{"storage":"8/256 GB","price":7950000,"oldPrice":null,"discount":""}]'::jsonb, '{"config":{"os":"Android 14, Funtouch 14\n(hỗ trợ cập nhật 2 bản Android chính)","chipset":"Qualcomm SM7550-AB Snapdragon 7 Gen 3 (4 nm)","cpu":"1x2.63 GHz Cortex-A715\n3x2.4 GHz Cortex-A715\n4x1.8 GHz Cortex-A510","gpu":"Adreno 720","ram":"8GB, LPDDR4X","storage":"128-256GB, UFS 2.2","availableStorage":"đang cập nhật!","externalMemory":"Không"},"cameraDisplay":{"screenSize":"6.77 inches","displayTech":"AMOLED, 1 tỷ màu, 120Hz, 4500 nits (peak)\n6.77 inches, Full HD+ (1080 x 2392 pixels)\nTỷ lệ 19.9:9; mật độ điểm ảnh ~387 ppi\nKính bảo vệ: Schott Xensation","resolution":"1080 x 2392 pixels","glassProtection":"đang cập nhật!","rearCamera":"50 MP, f/1.8 (góc rộng), 1/1.95\", 0.8µm, PDAF, OIS\n8 MP, f/2.2, 120˚ (góc siêu rộng)","rearVideo":"4K@30/60fps, 1080p, gyro-EIS, OIS","frontCamera":"16 MP, f/2.5 (góc rộng), 1/3.0\", 1.0µm","frontVideo":"1080p@30fps"},"battery":{"capacity":"Li-Ion 5500 mAh","chargingPort":"Type-C","chargingTech":"Sạc nhanh 80W, sạc 50% trong 21 ph (QC)\nSạc ngược 7.5W (dây)"},"features":{"sensors":"đang cập nhật!","security":"Cảm biến vân tay dưới màn hình","waterDust":"IP64","audio":"Không\nLoa kép stereo","special":"LED flash, panorama, HDR"},"connectivity":{"network":"5G","sim":"2 SIM, Nano SIM","wifi":"Wi-Fi 802.11 a/b/g/n/ac, Băng tần kép","bluetooth":"5.4, A2DP, LE","gps":"GPS, GALILEO, GLONASS, BDS, QZSS","other":"Không"},"design":{"dimensions":"163.7 x 75 x 7.5 mm (Xanh)\n163.7 x 75 x 8.0 mm (Cam)","weight":"184 g (Cam)\n190 g (Xanh)","materials":"Khung nhựa bo cong, Mặt lưng cong nhựa (Xanh) /da (Cam)","releaseDate":"đang cập nhật!","variantNote":"Nội địa / Xách tay"}}'::jsonb, '[{"name":"Cam","hex":"#DA6739"},{"name":"Xanh","hex":"#3A4949"}]'::jsonb,
  NULL, NULL, 'MobileCity', 'cn_domestic', 'Nội địa', '2025',
  '{"series":"T Series","specsSource":["https://mobilecity.vn/dien-thoai/vivo-t3-pro-5g-global.html"],"specsUpdatedAt":"2026-12-26","canonicalKey":"vivo-vivo-t3-pro-5g-global-mc","canonicalSource":"MobileCity","releaseYear":2025,"isNew2026":false}'::jsonb, true, false, 647, now(), now()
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
SELECT brand, COUNT(*) AS so_luong FROM public.products GROUP BY brand ORDER BY brand;
SELECT id, name, brand, image FROM public.products WHERE image IS NULL OR btrim(image) = '';
