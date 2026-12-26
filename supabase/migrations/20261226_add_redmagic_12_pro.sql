-- Migration: Them hang REDMAGIC va san pham REDMAGIC 12 Pro 5G 16GB (nguon: FPT Shop)
-- Project Supabase: iwzobythpyrpamrvvgle
-- Chay thu cong trong Supabase SQL Editor (an toan, idempotent UPSERT)

DO $$
DECLARE
  v_items jsonb := $tw_redmagic_json$[{"id":"redmagic-12-pro-5g-16gb","name":"REDMAGIC 12 Pro 5G 16GB","brand":"REDMAGIC","series":"REDMAGIC 12 Series","badge":"Mới 2026","image":"assets/images/phones/redmagic/redmagic-12-pro.webp","highlights":["6.85 inch AMOLED BOE X11 1.5K 185 Hz • 5000 nits","Snapdragon 8 Elite Extreme Gen 6 • Pin 8400 mAh, sạc 80 W"],"variants":[{"storage":"16 GB / 512 GB","price":29490000,"oldPrice":null,"discount":""}],"specs":{"config":{"os":"REDMAGIC OS 12 (nền tảng Android 17)","chipset":"Snapdragon 8 Elite Extreme Gen 6 (2 nm)","cpu":"Oryon 2+6 nhân tối đa 5 GHz (kèm chip chuyên dụng RedCore R5 & G1)","gpu":"Qualcomm Adreno","ram":"16 GB","storage":"512 GB","availableStorage":"đang cập nhật!","externalMemory":"Không hỗ trợ"},"cameraDisplay":{"screenSize":"6.85 inch","displayTech":"AMOLED BOE X11, 100% DCI-P3, Delta E < 1, HDR10, HLG, chứng nhận SGS, tần số quét 185 Hz (lấy mẫu cảm ứng trung bình 500 Hz, tức thời 5.000 Hz), độ sáng 1.900 nits toàn màn hình / 5.000 nits cục bộ","resolution":"2688 × 1216 pixels (1.5K)","glassProtection":"Corning Gorilla Glass GG7i","rearCamera":"Chính 50 MP (OV50J, f/1.89, OIS)\nGóc siêu rộng 50 MP (OV50D40, f/2.2)","rearVideo":"đang cập nhật!","frontCamera":"16 MP (OV16A, f/2.0, ẩn dưới màn hình thế hệ thứ 9)","frontVideo":"đang cập nhật!"},"battery":{"capacity":"8.400 mAh","chargingPort":"USB-C 3.2 Gen 2 (hỗ trợ xuất hình DisplayPort)","chargingTech":"Có dây: tối đa 80 W\nKhông dây: tối đa 80 W\nSạc ngược có dây & không dây, công nghệ tách sạc Charge Separation"},"features":{"sensors":"đang cập nhật!","security":"Vân tay siêu âm 3D dưới màn hình, nhận diện khuôn mặt","waterDust":"IP68, IP69 (quạt tản nhiệt đạt chuẩn IPX8)","audio":"Loa kép 1115E Dolby Atmos","special":"Hệ thống tản nhiệt AquaCore Cooling System 3.0 (tuần hoàn chất lỏng kép, kim loại lỏng 4.0, quạt Turbo Fan 25.500 vòng/phút), 2 phím chơi game Shoulder Trigger 520 Hz, phím Magic Key mở Game Space, đèn RGB mặt lưng, động cơ rung tuyến tính trục X 0815"},"connectivity":{"network":"5G","sim":"2 Nano-SIM (không hỗ trợ eSIM)","wifi":"Wi-Fi 7","bluetooth":"Bluetooth 6.0","gps":"GPS L1 + L5","other":"NFC, DisplayPort qua USB-C"},"design":{"dimensions":"Dài 163.03 mm - Ngang 75.96 mm - Dày 8.55 mm","weight":"223 g","materials":"đang cập nhật!","releaseDate":"12/2026","variantNote":"Chính hãng VN"}},"colors":[{"name":"Nightfreeze","hex":"#1F2937"},{"name":"Subzero","hex":"#DCE3EA"}],"rating":null,"sold":"","specsSource":["https://fptshop.com.vn/dien-thoai/redmagic-12-pro-16gb"],"specsUpdatedAt":"2026-12-26","canonicalKey":"redmagic-redmagic-12-pro-5g-vn","canonicalSource":"FPT Shop","releaseYear":2026,"releaseDate":"2026-12","isNew2026":true,"variantType":"official_vn","variantLabel":"Chính hãng","priceSource":"FPT Shop"}]$tw_redmagic_json$::jsonb;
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
          NULLIF($1->>'priceSource', ''),
          $1->>'variantType',
          $1->>'variantLabel',
          $1->>'releaseDate',
          jsonb_build_object(
            'series', COALESCE($1->>'series', ''),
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
    RAISE EXCEPTION 'Khong nhan dien duoc schema bang public.products';
  END IF;
END $$;

-- Kiem tra lai ket qua sau khi chay:
SELECT id, name, brand, price_source, variants, is_published, updated_at
FROM public.products
WHERE id = 'redmagic-12-pro-5g-16gb';
