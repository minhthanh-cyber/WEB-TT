-- Migration v2: Dong bo chuan 7 mau Sony Xperia (da sua loi khop nham 10 V / 10 VII & nhan dien 1_245.webp = Xperia 5 IV)
-- Tu dong tuong thich ca bang public.products 22 cot (schema.sql / live) lan 5 cot cu (seed_products.sql)
-- Project Supabase: iwzobythpyrpamrvvgle

DO $$
DECLARE
  v_items jsonb := $tw_sony_json$[{"id":"xperia-1-viii","name":"Sony Xperia 1 VIII","brand":"Sony","badge":"Mới 2026","image":"assets/images/phones/sony/sony-xperia-1-viii-black-05.webp","highlights":["6.5 inch OLED FHD+ HDR 120 Hz","Snapdragon 8 Elite Gen 5"],"variants":[{"storage":"256 GB","price":33290000,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android 16","chipset":"Snapdragon 8 Elite Gen 5","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"12 GB","storage":"256 GB","availableStorage":"đang cập nhật!","externalMemory":"Hỗ trợ thẻ nhớ mở rộng 2 TB"},"cameraDisplay":{"screenSize":"6.5 inches","displayTech":"OLED 120 Hz, HDR, DCI-P3 100%, BRAVIA Sunlight Vision","resolution":"1080 x 2340 pixels (FullHD+)","glassProtection":"đang cập nhật!","rearCamera":"Chính 52 MP (f/1.9) + Tele 50 MP (f/2.8) + Góc siêu rộng 50 MP (f/2.0)","rearVideo":"đang cập nhật!","frontCamera":"12 MP (f/2.0)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 SIM (Nano-SIM)","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"08/2026","variantNote":"Chính hãng VN"}},"colors":[{"name":"Đen","hex":"#18181B"}],"rating":null,"sold":"","specsSource":["https://cellphones.com.vn/dien-thoai-sony-xperia-1-viii.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-1-viii-5g-vn","canonicalSource":"","releaseYear":2026,"releaseDate":"2026-08","isNew2026":true,"variantType":"official_vn","variantLabel":"Chính hãng"},{"id":"xperia-1-vii","name":"Sony Xperia 1 VII","brand":"Sony","badge":"Ống kính ZEISS","image":"assets/images/phones/sony/dien-thoai-sony-xperia-1-vii.webp","highlights":["6.5 inch OLED FHD+ 120 Hz","Snapdragon 8 Elite"],"variants":[{"storage":"256 GB","price":23490000,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android 15","chipset":"Snapdragon 8 Elite","cpu":"Kryo","gpu":"Adreno","ram":"12 GB","storage":"256 GB","availableStorage":"đang cập nhật!","externalMemory":"Hỗ trợ thẻ nhớ mở rộng 2 TB"},"cameraDisplay":{"screenSize":"6.5 inches","displayTech":"OLED 120 Hz, DCI-P3 100%, BT.2020, 10-bit, cảm biến ánh sáng trước/sau","resolution":"1080 x 2340 pixels (FullHD+)","glassProtection":"đang cập nhật!","rearCamera":"Chính 52 MP (f/1.9) + Tele 12 MP (f/2.3–f/3.5) + Góc siêu rộng 50 MP (f/2.0)","rearVideo":"đang cập nhật!","frontCamera":"12 MP (f/2.0)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 SIM (Nano-SIM)","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"đang cập nhật!","weight":"197 g","materials":"đang cập nhật!","releaseDate":"06/2025","variantNote":"Chính hãng VN"}},"colors":[{"name":"Xanh rêu","hex":"#4D5D53"},{"name":"Tím hoa lan","hex":"#7B6888"},{"name":"Đen chì","hex":"#1C1C1E"}],"rating":4.8,"sold":"680","specsSource":["https://cellphones.com.vn/dien-thoai-sony-xperia-1-vii.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-1-vii-5g-vn","canonicalSource":"","releaseYear":2025,"releaseDate":"2025-06","isNew2026":false,"variantType":"official_vn","variantLabel":"Chính hãng"},{"id":"xperia-10-viii","name":"Sony Xperia 10 VIII","brand":"Sony","badge":"Mới 2026","image":"assets/images/phones/sony/dien-thoai-sony-xperia-10-viii-1.webp","highlights":["6.1 inch FHD+ OLED 120 Hz","Snapdragon 6 Gen 3, pin 5000 mAh"],"variants":[{"storage":"128 GB","price":16490000,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android 16","chipset":"Snapdragon 6 Gen 3","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"8 GB (+6 GB RAM ảo)","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC tối đa 2 TB"},"cameraDisplay":{"screenSize":"6.1 inches","displayTech":"FHD+ OLED, 120 Hz, cảm ứng 120 Hz, DCI-P3 100%","resolution":"1080 x 2340 pixels (FullHD+)","glassProtection":"Corning Gorilla Glass Victus 2","rearCamera":"50 MP (cảm biến 1/1.56 inch, OIS) + 13 MP","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65/IP68","audio":"Loa stereo hướng trước, Hi-Res Audio, 360 Reality Audio, jack 3.5 mm","special":"Nút chụp vật lý riêng; cam kết 4 thế hệ Android & 6 năm bảo mật"},"connectivity":{"network":"5G","sim":"2 Nano-SIM","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"NFC"},"design":{"dimensions":"153 x 72 x 8.3 mm","weight":"168 g","materials":"đang cập nhật!","releaseDate":"2026","variantNote":"Chính hãng VN (đối chiếu giá niêm yết vs dự kiến 13,49 triệu trên CellphoneS)"}},"colors":[],"rating":null,"sold":"","specsSource":["https://cellphones.com.vn/dien-thoai-sony-xperia-10-viii.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-10-viii-5g-vn","canonicalSource":"","releaseYear":2026,"releaseDate":"2026","isNew2026":true,"variantType":"official_vn","variantLabel":"Chính hãng"},{"id":"xperia-5-iv","name":"Sony Xperia 5 IV","brand":"Sony","badge":"Nhỏ gọn cao cấp","image":"assets/images/phones/sony/1_245.webp","highlights":["6.1 inch OLED 120 Hz nhỏ gọn","Pin 5000 mAh, mạng 5G"],"variants":[{"storage":"128 GB","price":null,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android","chipset":"Qualcomm SM8450 Snapdragon 8 thế hệ 1 (4 nm)","cpu":"đang cập nhật!","gpu":"Adreno 730","ram":"8 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"6.1 inches","displayTech":"đang cập nhật!","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"Camera góc rộng: 12MP, f/1.7, 1.8µm Camera tele: 12MP, f/2.4, 60 mm, OIS Camera góc siêu rộng: 12MP, f/2.2, 124˚, 16mm, PDAF","rearVideo":"4K@24/25/30/60/120fps HDR 1080p@30/60/120fps Con quay hồi chuyển 5 trục EIS, OIS","frontCamera":"Camera góc rộng: 12MP, f/2.0, 24mm, 1 / 2.9 \", 1.25µm","frontVideo":"đang cập nhật!"},"battery":{"capacity":"5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh, 50% trong 30 phút (được quảng cáo) Sạc không dây Sạc không dây ngược USB Power Delivery 3.0"},"features":{"sensors":"Cảm biến gia tốc, Cảm biến tiệm cận, Cảm biến ánh sáng, La bàn, Con quay hồi chuyển, Cảm biến áp kế","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"đang cập nhật!","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"2 SIM (Nano-SIM)","wifi":"Wi-Fi 802.11 a / b / g / n / ac / 6e, ba băng tần, Wi-Fi Direct, DLNA, điểm phát sóng","bluetooth":"5.2, A2DP, aptX HD, LE","gps":"Có, với A-GPS băng tần kép, GLONASS, BDS, GALILEO, QZSS","other":"đang cập nhật!"},"design":{"dimensions":"156 x 67 x 8,2 mm","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"09/2022","variantNote":"Chính hãng"}},"colors":[],"rating":null,"sold":"","specsSource":["https://cellphones.com.vn/mobile/sony.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-5-iv-5g-vn","canonicalSource":"","releaseYear":2022,"releaseDate":"2022-09","isNew2026":false,"variantType":"official_vn","variantLabel":"Chính hãng"},{"id":"xperia-5-v","name":"Sony Xperia 5 V","brand":"Sony","badge":"Ống kính ZEISS","image":"assets/images/phones/sony/sony-xperia-5v.webp","highlights":["~6.1 inch OLED FHD+ 120 Hz","Snapdragon 8 Gen 2 (tham khảo)"],"variants":[{"storage":"128 GB","price":null,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android 13 (có thể nâng cấp)","chipset":"~Snapdragon 8 Gen 2","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"~8 GB","storage":"128 GB / 256 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"~6.1 inches","displayTech":"OLED FHD+ 120 Hz (21:9)","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"48 MP (Exmor T) + 12 MP góc rộng","rearVideo":"đang cập nhật!","frontCamera":"12 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"~5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"Sạc nhanh ~30 W"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65/IP68","audio":"Loa stereo, jack 3.5 mm","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"09/2023","variantNote":"Thông số tham khảo, đang đối chiếu CellphoneS"}},"colors":[],"rating":null,"sold":"","specsSource":["https://cellphones.com.vn/mobile/sony.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-5-v-5g-vn","canonicalSource":"","releaseYear":2023,"releaseDate":"2023-09","isNew2026":false,"variantType":"official_vn","variantLabel":"Chính hãng"},{"id":"xperia-10-v","name":"Sony Xperia 10 V","brand":"Sony","badge":"Pin bền, siêu nhẹ","image":"assets/images/phones/sony/sony-xperia-10v.webp","highlights":["~6.1 inch OLED FHD+ (21:9)","Pin ~5000 mAh, nhẹ ~159 g"],"variants":[{"storage":"128 GB","price":null,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android 13 (có thể nâng cấp)","chipset":"~Snapdragon 695 5G","cpu":"đang cập nhật!","gpu":"đang cập nhật!","ram":"~6 GB / 8 GB","storage":"128 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"~6.1 inches","displayTech":"OLED FHD+ 60 Hz (21:9)","resolution":"đang cập nhật!","glassProtection":"đang cập nhật!","rearCamera":"48 MP + 8 MP góc rộng + 8 MP tele 2x","rearVideo":"đang cập nhật!","frontCamera":"8 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"~5000 mAh","chargingPort":"đang cập nhật!","chargingTech":"đang cập nhật!"},"features":{"sensors":"đang cập nhật!","security":"đang cập nhật!","waterDust":"IP65/IP68","audio":"Loa stereo, jack 3.5 mm","special":"đang cập nhật!"},"connectivity":{"network":"5G","sim":"đang cập nhật!","wifi":"đang cập nhật!","bluetooth":"đang cập nhật!","gps":"đang cập nhật!","other":"đang cập nhật!"},"design":{"dimensions":"đang cập nhật!","weight":"~159 g","materials":"đang cập nhật!","releaseDate":"05/2023","variantNote":"Thông số tham khảo, đang đối chiếu CellphoneS"}},"colors":[],"rating":null,"sold":"","specsSource":["https://cellphones.com.vn/mobile/sony.html"],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-10-v-5g-vn","canonicalSource":"","releaseYear":2023,"releaseDate":"2023-05","isNew2026":false,"variantType":"official_vn","variantLabel":"Chính hãng"},{"id":"xperia-x-compact","name":"Sony Xperia X Compact","brand":"Sony","badge":"Đời cổ 2016","image":"assets/images/phones/sony/sony-xperia-x-compact_2_.webp","highlights":["~4.6 inch HD nhỏ gọn","Camera sau 23 MP"],"variants":[{"storage":"32 GB","price":null,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"Android","chipset":"Snapdragon 650","cpu":"đang cập nhật!","gpu":"Adreno 510","ram":"3 GB","storage":"32 GB","availableStorage":"đang cập nhật!","externalMemory":"microSDXC"},"cameraDisplay":{"screenSize":"4.6 inches","displayTech":"IPS LCD HD","resolution":"720 x 1280 pixels","glassProtection":"đang cập nhật!","rearCamera":"Camera góc rộng: 23 MP, f/2.0, 24mm, 1/2.3\", PDAF","rearVideo":"1080p@30fps, 1080p@60fps","frontCamera":"5 MP","frontVideo":"đang cập nhật!"},"battery":{"capacity":"2700 mAh","chargingPort":"USB Type-C","chargingTech":"Sạc nhanh 18W"},"features":{"sensors":"Cảm biến gia tốc, Cảm biến tiệm cận, Cảm biến ánh sáng, La bàn, Con quay hồi chuyển, Cảm biến áp kế","security":"Cảm biến vân tay cạnh bên","waterDust":"đang cập nhật!","audio":"Loa âm thanh nổi","special":"đang cập nhật!"},"connectivity":{"network":"4G","sim":"Nano-SIM","wifi":"802.11 a/b/g/n/ac","bluetooth":"v4.2, A2DP, aptX, LE","gps":"GPS, GLONASS/ BDS","other":"đang cập nhật!"},"design":{"dimensions":"129 x 65 x 9.5 mm","weight":"đang cập nhật!","materials":"đang cập nhật!","releaseDate":"09/2016","variantNote":"Chính hãng"}},"colors":[],"rating":null,"sold":"","specsSource":[],"specsUpdatedAt":"2026-12-22","canonicalKey":"sony-sony-xperia-x-compact-vn","canonicalSource":"","releaseYear":2016,"releaseDate":"2016-09","isNew2026":false,"variantType":"official_vn","variantLabel":"Tham khảo"}]$tw_sony_json$::jsonb;
  v_item jsonb;
  v_has_22 boolean;
  v_has_5 boolean;
  v_next_order integer := 0;
BEGIN
  SELECT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'products' AND column_name = 'is_published'
  ) INTO v_has_22;

  SELECT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'products' AND column_name = 'data'
  ) INTO v_has_5;

  IF v_has_22 THEN
    EXECUTE 'SELECT COALESCE(MAX(sort_order), 0) + 1 FROM public.products' INTO v_next_order;

    FOR v_item IN SELECT * FROM jsonb_array_elements(v_items) LOOP
      EXECUTE $q$
        INSERT INTO public.products (
          id, name, brand, badge, image, highlights, variants, specs, colors,
          rating, sold, price_source, variant_type, variant_label, release_date,
          meta, is_published, is_legacy, sort_order, updated_at
        ) VALUES (
          $1->>'id',
          $1->>'name',
          $1->>'brand',
          $1->>'badge',
          $1->>'image',
          COALESCE($1->'highlights', '[]'::jsonb),
          COALESCE($1->'variants', '[]'::jsonb),
          COALESCE($1->'specs', '{}'::jsonb),
          COALESCE($1->'colors', '[]'::jsonb),
          NULLIF($1->>'rating', '')::numeric(3,2),
          NULLIF($1->>'sold', ''),
          NULLIF($1->'specsSource'->>0, ''),
          $1->>'variantType',
          $1->>'variantLabel',
          $1->>'releaseDate',
          jsonb_build_object(
            'specsSource', COALESCE($1->'specsSource', '[]'::jsonb),
            'specsUpdatedAt', $1->>'specsUpdatedAt',
            'canonicalKey', $1->>'canonicalKey',
            'canonicalSource', COALESCE($1->>'canonicalSource', ''),
            'releaseYear', CASE WHEN ($1->>'releaseYear') ~ '^\d+$' THEN ($1->>'releaseYear')::int ELSE NULL END,
            'isNew2026', COALESCE(($1->>'isNew2026')::boolean, false)
          ),
          true,
          false,
          $2,
          now()
        )
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          brand = EXCLUDED.brand,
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
          updated_at = now()
      $q$ USING v_item, v_next_order;
      v_next_order := v_next_order + 1;
    END LOOP;
  ELSIF v_has_5 THEN
    FOR v_item IN SELECT * FROM jsonb_array_elements(v_items) LOOP
      EXECUTE $q$
        INSERT INTO public.products (id, name, brand, hidden, data)
        VALUES ($1->>'id', $1->>'name', $1->>'brand', false, $1)
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          brand = EXCLUDED.brand,
          hidden = false,
          data = EXCLUDED.data
      $q$ USING v_item;
    END LOOP;
  ELSE
    RAISE EXCEPTION 'Khong nhan dien duoc schema bang public.products (khong thay cot is_published hay data).';
  END IF;
END $$;

SELECT id, name, brand
FROM public.products
WHERE lower(brand) = 'sony'
ORDER BY id;
