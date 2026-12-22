-- ==========================================================================
-- WEB-TT: Dong bo duong dan anh san pham sang .webp da xoa phong (2026-12-22)
-- Tong so anh doi duoi: 182
-- ==========================================================================
DROP TABLE IF EXISTS _tw_img_map;
CREATE TEMP TABLE _tw_img_map (
  old_path text PRIMARY KEY,
  new_path text NOT NULL
);

BEGIN;

INSERT INTO _tw_img_map (old_path, new_path) VALUES
  ('assets/images/phones/apple/iphone-15-hong-thumb-1.jpg', 'assets/images/phones/apple/iphone-15-hong-thumb-1.webp'),
  ('assets/images/phones/apple/iphone-16-white.png', 'assets/images/phones/apple/iphone-16-white.webp'),
  ('assets/images/phones/apple/iphone-16e-den-thumb.jpg', 'assets/images/phones/apple/iphone-16e-den-thumb.webp'),
  ('assets/images/phones/apple/iphone-17-pro-cam-thumb.jpg', 'assets/images/phones/apple/iphone-17-pro-cam-thumb.webp'),
  ('assets/images/phones/apple/iphone-17-pro-max-cam-thumb.jpg', 'assets/images/phones/apple/iphone-17-pro-max-cam-thumb.webp'),
  ('assets/images/phones/apple/iphone-17-trang-thumb-3.jpg', 'assets/images/phones/apple/iphone-17-trang-thumb-3.webp'),
  ('assets/images/phones/apple/iphone-17e-256gb-hong-thumb.jpg', 'assets/images/phones/apple/iphone-17e-256gb-hong-thumb.webp'),
  ('assets/images/phones/apple/iphone-18-pro-max-do-thumb.jpg', 'assets/images/phones/apple/iphone-18-pro-max-do-thumb.webp'),
  ('assets/images/phones/apple/iphone-18-pro-xanh-thumb.jpg', 'assets/images/phones/apple/iphone-18-pro-xanh-thumb.webp'),
  ('assets/images/phones/apple/iphone-air-vang-thumb.jpg', 'assets/images/phones/apple/iphone-air-vang-thumb.webp'),
  ('assets/images/phones/apple/iphone-duo-white-thumb.jpg', 'assets/images/phones/apple/iphone-duo-white-thumb.webp'),
  ('assets/images/phones/honor/anh-thum-honor-700-pro.png', 'assets/images/phones/honor/anh-thum-honor-700-pro.webp'),
  ('assets/images/phones/honor/anh-thum-honor-power-3-1.png', 'assets/images/phones/honor/anh-thum-honor-power-3-1.webp'),
  ('assets/images/phones/honor/anh-thum-honor-win-rt2-5g.png', 'assets/images/phones/honor/anh-thum-honor-win-rt2-5g.webp'),
  ('assets/images/phones/honor/anh-thum-honor-x80-pro-max.png', 'assets/images/phones/honor/anh-thum-honor-x80-pro-max.webp'),
  ('assets/images/phones/honor/anh-thum-honor-x90-pro-max-1.png', 'assets/images/phones/honor/anh-thum-honor-x90-pro-max-1.webp'),
  ('assets/images/phones/honor/honor-400-5g-12gb-256gb-den-thumb.jpg', 'assets/images/phones/honor/honor-400-5g-12gb-256gb-den-thumb.webp'),
  ('assets/images/phones/honor/honor-500-5g.png', 'assets/images/phones/honor/honor-500-5g.webp'),
  ('assets/images/phones/honor/honor-600-lite-den-thumb.jpg', 'assets/images/phones/honor/honor-600-lite-den-thumb.webp'),
  ('assets/images/phones/honor/honor-600-pro-cam-thumbn.jpg', 'assets/images/phones/honor/honor-600-pro-cam-thumbn.webp'),
  ('assets/images/phones/honor/honor-600-pro-molly-12gb-512gb-thumb-639165315982574935-600x600.jpg', 'assets/images/phones/honor/honor-600-pro-molly-12gb-512gb-thumb-639165315982574935-600x600.webp'),
  ('assets/images/phones/honor/honor-600-trang-thumb.jpg', 'assets/images/phones/honor/honor-600-trang-thumb.webp'),
  ('assets/images/phones/honor/honor-600s-vang-thumb140840.jpg', 'assets/images/phones/honor/honor-600s-vang-thumb140840.webp'),
  ('assets/images/phones/honor/honor-gt-5g.png', 'assets/images/phones/honor/honor-gt-5g.webp'),
  ('assets/images/phones/honor/honor-magic7-5g.png', 'assets/images/phones/honor/honor-magic7-5g.webp'),
  ('assets/images/phones/honor/honor-magic8-5g.png', 'assets/images/phones/honor/honor-magic8-5g.webp'),
  ('assets/images/phones/honor/honor-magic8-pro-5g.png', 'assets/images/phones/honor/honor-magic8-pro-5g.webp'),
  ('assets/images/phones/honor/honor-play-10-3gb-64gb-den-thumb.jpg', 'assets/images/phones/honor/honor-play-10-3gb-64gb-den-thumb.webp'),
  ('assets/images/phones/honor/honor-v-purse.jpg', 'assets/images/phones/honor/honor-v-purse.webp'),
  ('assets/images/phones/honor/honor-win-3.png', 'assets/images/phones/honor/honor-win-3.webp'),
  ('assets/images/phones/honor/honor-x5c-plus-4gb-64gb-den-thumb.jpg', 'assets/images/phones/honor/honor-x5c-plus-4gb-64gb-den-thumb.webp'),
  ('assets/images/phones/honor/honor-x6c-6gb-128gb-trang-thumb.jpg', 'assets/images/phones/honor/honor-x6c-6gb-128gb-trang-thumb.webp'),
  ('assets/images/phones/honor/honor-x6e-4gb-256gb-vang-thumb154603.jpg', 'assets/images/phones/honor/honor-x6e-4gb-256gb-vang-thumb154603.webp'),
  ('assets/images/phones/honor/honor-x70-1.png', 'assets/images/phones/honor/honor-x70-1.webp'),
  ('assets/images/phones/honor/honor-x7d-5g-gold-thumb.jpg', 'assets/images/phones/honor/honor-x7d-5g-gold-thumb.webp'),
  ('assets/images/phones/honor/honor-x7d-8gb-128gb-den-thumb.jpg', 'assets/images/phones/honor/honor-x7d-8gb-128gb-den-thumb.webp'),
  ('assets/images/phones/honor/honor-x8d-8gb-128gb-xanh-thumb.jpg', 'assets/images/phones/honor/honor-x8d-8gb-128gb-xanh-thumb.webp'),
  ('assets/images/phones/honor/honor-x9d-5g-12gb-256gb-do-thumb-1-2.jpg', 'assets/images/phones/honor/honor-x9d-5g-12gb-256gb-do-thumb-1-2.webp'),
  ('assets/images/phones/honor/honor-x9d.png', 'assets/images/phones/honor/honor-x9d.webp'),
  ('assets/images/phones/honor/meizu-lucky08.jpg', 'assets/images/phones/honor/meizu-lucky08.webp'),
  ('assets/images/phones/honor/thuml.jpg', 'assets/images/phones/honor/thuml.webp'),
  ('assets/images/phones/motorola/motorola-edge-60-fusion-xam-thumbnew094850.jpg', 'assets/images/phones/motorola/motorola-edge-60-fusion-xam-thumbnew094850.webp'),
  ('assets/images/phones/motorola/motorola-edge-70-fusion-den-thumbnew100028.jpg', 'assets/images/phones/motorola/motorola-edge-70-fusion-den-thumbnew100028.webp'),
  ('assets/images/phones/motorola/motorola-edge-70-xam-thumbnew095513.jpg', 'assets/images/phones/motorola/motorola-edge-70-xam-thumbnew095513.webp'),
  ('assets/images/phones/motorola/motorola-g06-power-xanh-thumbn092823.jpg', 'assets/images/phones/motorola/motorola-g06-power-xanh-thumbn092823.webp'),
  ('assets/images/phones/motorola/motorola-g35-den-thumbn093727.jpg', 'assets/images/phones/motorola/motorola-g35-den-thumbn093727.webp'),
  ('assets/images/phones/motorola/motorola-g37-xam-thumbn095011.jpg', 'assets/images/phones/motorola/motorola-g37-xam-thumbn095011.webp'),
  ('assets/images/phones/motorola/motorola-g57-power-xanh-bac-ha-thumbn095802.jpg', 'assets/images/phones/motorola/motorola-g57-power-xanh-bac-ha-thumbn095802.webp'),
  ('assets/images/phones/motorola/motorola-g86-power-xanh-tim-thumbn100623.jpg', 'assets/images/phones/motorola/motorola-g86-power-xanh-tim-thumbn100623.webp'),
  ('assets/images/phones/motorola/motorola-razr-60-trang-kem-thumbnew101252.jpg', 'assets/images/phones/motorola/motorola-razr-60-trang-kem-thumbnew101252.webp'),
  ('assets/images/phones/motorola/motorola-razr-fold-trang-thumb101624.jpg', 'assets/images/phones/motorola/motorola-razr-fold-trang-thumb101624.webp'),
  ('assets/images/phones/motorola/motorola-signature-ghi-den-thumbnew102351.jpg', 'assets/images/phones/motorola/motorola-signature-ghi-den-thumbnew102351.webp'),
  ('assets/images/phones/oppo/oppo-a6-green-thumb.jpg', 'assets/images/phones/oppo/oppo-a6-green-thumb.webp'),
  ('assets/images/phones/oppo/oppo-a6-pro-4g-titan-thumbai135759.jpg', 'assets/images/phones/oppo/oppo-a6-pro-4g-titan-thumbai135759.webp'),
  ('assets/images/phones/oppo/oppo-a6-pro-5g-pink-thumbai132224.jpg', 'assets/images/phones/oppo/oppo-a6-pro-5g-pink-thumbai132224.webp'),
  ('assets/images/phones/oppo/oppo-a6c-tim-thumbai133833.jpg', 'assets/images/phones/oppo/oppo-a6c-tim-thumbai133833.webp'),
  ('assets/images/phones/oppo/oppo-a6t-pro-tim-thumbai135347.jpg', 'assets/images/phones/oppo/oppo-a6t-pro-tim-thumbai135347.webp'),
  ('assets/images/phones/oppo/oppo-a6t-tim-thumb.jpg', 'assets/images/phones/oppo/oppo-a6t-tim-thumb.webp'),
  ('assets/images/phones/oppo/oppo-a6x-titan-tim-thumb.jpg', 'assets/images/phones/oppo/oppo-a6x-titan-tim-thumb.webp'),
  ('assets/images/phones/oppo/oppo-a7-pro-5g-xanh-thumb093504.jpg', 'assets/images/phones/oppo/oppo-a7-pro-5g-xanh-thumb093504.webp'),
  ('assets/images/phones/oppo/oppo-find-n6-xam-thumb-1-2.jpg', 'assets/images/phones/oppo/oppo-find-n6-xam-thumb-1-2.webp'),
  ('assets/images/phones/oppo/oppo-find-x10-pro-max-trang-thumbai144708.jpg', 'assets/images/phones/oppo/oppo-find-x10-pro-max-trang-thumbai144708.webp'),
  ('assets/images/phones/oppo/oppo-find-x10-titan-thumbai143856.jpg', 'assets/images/phones/oppo/oppo-find-x10-titan-thumbai143856.webp'),
  ('assets/images/phones/oppo/oppo-find-x9-ultra-cam-thumb-600x600091457.jpg', 'assets/images/phones/oppo/oppo-find-x9-ultra-cam-thumb-600x600091457.webp'),
  ('assets/images/phones/oppo/oppo-find-x9s-xam-thumb-1.jpg', 'assets/images/phones/oppo/oppo-find-x9s-xam-thumb-1.webp'),
  ('assets/images/phones/oppo/oppo-n3-flip-den-thumbai.jpg', 'assets/images/phones/oppo/oppo-n3-flip-den-thumbai.webp'),
  ('assets/images/phones/oppo/oppo-reno13-blue-thumbnew.jpg', 'assets/images/phones/oppo/oppo-reno13-blue-thumbnew.webp'),
  ('assets/images/phones/oppo/oppo-reno15-5g-trang-thumbn163311.jpg', 'assets/images/phones/oppo/oppo-reno15-5g-trang-thumbn163311.webp'),
  ('assets/images/phones/oppo/oppo-reno15-pro-5g-xanh-duong-thumbn163445.jpg', 'assets/images/phones/oppo/oppo-reno15-pro-5g-xanh-duong-thumbn163445.webp'),
  ('assets/images/phones/oppo/oppo-reno16-pro-den-thumb170257.jpg', 'assets/images/phones/oppo/oppo-reno16-pro-den-thumb170257.webp'),
  ('assets/images/phones/oppo/oppo-reno16-tim-nhat-thumb170354.jpg', 'assets/images/phones/oppo/oppo-reno16-tim-nhat-thumb170354.webp'),
  ('assets/images/phones/oppo/oppo-reno16f-trang-thumb170131.jpg', 'assets/images/phones/oppo/oppo-reno16f-trang-thumb170131.webp'),
  ('assets/images/phones/realme/gt-neo-5-ma-u-tra-ng.jpg', 'assets/images/phones/realme/gt-neo-5-ma-u-tra-ng.webp'),
  ('assets/images/phones/realme/gt-neo-5-se-gia-re.jpg', 'assets/images/phones/realme/gt-neo-5-se-gia-re.webp'),
  ('assets/images/phones/realme/honor-power-1.jpg', 'assets/images/phones/realme/honor-power-1.webp'),
  ('assets/images/phones/realme/realme-11-pro-plus.png', 'assets/images/phones/realme/realme-11-pro-plus.webp'),
  ('assets/images/phones/realme/realme-12-pro-plus.png', 'assets/images/phones/realme/realme-12-pro-plus.webp'),
  ('assets/images/phones/realme/realme-14-pro-5g-3.png', 'assets/images/phones/realme/realme-14-pro-5g-3.webp'),
  ('assets/images/phones/realme/realme-15-5g.png', 'assets/images/phones/realme/realme-15-5g.webp'),
  ('assets/images/phones/realme/realme-15-pro-5g.png', 'assets/images/phones/realme/realme-15-pro-5g.webp'),
  ('assets/images/phones/realme/realme-gt-6t-5g.png', 'assets/images/phones/realme/realme-gt-6t-5g.webp'),
  ('assets/images/phones/realme/realme-gt-neo-5-sa-c-240w-1.jpg', 'assets/images/phones/realme/realme-gt-neo-5-sa-c-240w-1.webp'),
  ('assets/images/phones/realme/realme-gt-neo-6-se.jpg', 'assets/images/phones/realme/realme-gt-neo-6-se.webp'),
  ('assets/images/phones/realme/realme-gt-neo5-se.png', 'assets/images/phones/realme/realme-gt-neo5-se.webp'),
  ('assets/images/phones/realme/realme-gt5-5g-2.png', 'assets/images/phones/realme/realme-gt5-5g-2.webp'),
  ('assets/images/phones/realme/realme-gt5-pro.png', 'assets/images/phones/realme/realme-gt5-pro.webp'),
  ('assets/images/phones/realme/realme-gt5.png', 'assets/images/phones/realme/realme-gt5.webp'),
  ('assets/images/phones/realme/realme-gt6-xa-ch-tay.jpg', 'assets/images/phones/realme/realme-gt6-xa-ch-tay.webp'),
  ('assets/images/phones/realme/realme-gt7-5g.png', 'assets/images/phones/realme/realme-gt7-5g.webp'),
  ('assets/images/phones/realme/realme-gt7-pro-racing-edition.png', 'assets/images/phones/realme/realme-gt7-pro-racing-edition.webp'),
  ('assets/images/phones/realme/realme-gt7-pro.png', 'assets/images/phones/realme/realme-gt7-pro.webp'),
  ('assets/images/phones/realme/realme-gt8-5g-4.png', 'assets/images/phones/realme/realme-gt8-5g-4.webp'),
  ('assets/images/phones/realme/realme-gt8-pro-5g-3.png', 'assets/images/phones/realme/realme-gt8-pro-5g-3.webp'),
  ('assets/images/phones/realme/realme-neo-7x.png', 'assets/images/phones/realme/realme-neo-7x.webp'),
  ('assets/images/phones/realme/realme-neo7-se-1.png', 'assets/images/phones/realme/realme-neo7-se-1.webp'),
  ('assets/images/phones/realme/realme-neo7-turbo.png', 'assets/images/phones/realme/realme-neo7-turbo.webp'),
  ('assets/images/phones/realme/realme-neo7.jpg', 'assets/images/phones/realme/realme-neo7.webp'),
  ('assets/images/phones/realme/realme-neo8-5g-4.png', 'assets/images/phones/realme/realme-neo8-5g-4.webp'),
  ('assets/images/phones/realme/realme-q5-pro-5g-gia-re-1.jpg', 'assets/images/phones/realme/realme-q5-pro-5g-gia-re-1.webp'),
  ('assets/images/phones/realme/realme-v30-gia-re.jpg', 'assets/images/phones/realme/realme-v30-gia-re.webp'),
  ('assets/images/phones/realme/realme-v50.png', 'assets/images/phones/realme/realme-v50.webp'),
  ('assets/images/phones/realme/realme-v60-5g.png', 'assets/images/phones/realme/realme-v60-5g.webp'),
  ('assets/images/phones/realme/thuml-2.jpg', 'assets/images/phones/realme/thuml-2.webp'),
  ('assets/images/phones/rogphone/asus-rog-phone-9-pro-1.png', 'assets/images/phones/rogphone/asus-rog-phone-9-pro-1.webp'),
  ('assets/images/phones/rogphone/asus-rog-phone-9.png', 'assets/images/phones/rogphone/asus-rog-phone-9.webp'),
  ('assets/images/phones/rogphone/og-phone-5-den.jpg', 'assets/images/phones/rogphone/og-phone-5-den.webp'),
  ('assets/images/phones/rogphone/rog-phone-3-thuml.jpg', 'assets/images/phones/rogphone/rog-phone-3-thuml.webp'),
  ('assets/images/phones/rogphone/rogphone-8.jpg', 'assets/images/phones/rogphone/rogphone-8.webp'),
  ('assets/images/phones/rogphone/thuml(1).jpg', 'assets/images/phones/rogphone/thuml(1).webp'),
  ('assets/images/phones/rogphone/thuml-11.jpg', 'assets/images/phones/rogphone/thuml-11.webp'),
  ('assets/images/phones/rogphone/thuml-4.jpg', 'assets/images/phones/rogphone/thuml-4.webp'),
  ('assets/images/phones/rogphone/thuml.jpg', 'assets/images/phones/rogphone/thuml.webp'),
  ('assets/images/phones/samsung/galaxy-a17-5g-blue-thumbai.jpg', 'assets/images/phones/samsung/galaxy-a17-5g-blue-thumbai.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a07-black-thumbnew.jpg', 'assets/images/phones/samsung/samsung-galaxy-a07-black-thumbnew.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a07-den-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-a07-den-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a07s-xanh-la-thumbn141334.jpg', 'assets/images/phones/samsung/samsung-galaxy-a07s-xanh-la-thumbn141334.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a08-xanh-den-thumbn103601.jpg', 'assets/images/phones/samsung/samsung-galaxy-a08-xanh-den-thumbn103601.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a17-lte-den-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-a17-lte-den-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a18-black-thumb104405.jpg', 'assets/images/phones/samsung/samsung-galaxy-a18-black-thumb104405.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a26-5g-black-thumbn.jpg', 'assets/images/phones/samsung/samsung-galaxy-a26-5g-black-thumbn.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a27-den-thumb000716.jpg', 'assets/images/phones/samsung/samsung-galaxy-a27-den-thumb000716.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a37-5g-trang-thumb215219.jpg', 'assets/images/phones/samsung/samsung-galaxy-a37-5g-trang-thumb215219.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-a57-5g-tim-thumb220734.jpg', 'assets/images/phones/samsung/samsung-galaxy-a57-5g-tim-thumb220734.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-flip-8.avif', 'assets/images/phones/samsung/samsung-galaxy-flip-8.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-fold-8-ultra.avif', 'assets/images/phones/samsung/samsung-galaxy-fold-8-ultra.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-fold-8.avif', 'assets/images/phones/samsung/samsung-galaxy-fold-8.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s25-blue-thumbai.jpg', 'assets/images/phones/samsung/samsung-galaxy-s25-blue-thumbai.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s25-fe-black-thumbai.jpg', 'assets/images/phones/samsung/samsung-galaxy-s25-fe-black-thumbai.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s25-ultra-blue-thumbai.jpg', 'assets/images/phones/samsung/samsung-galaxy-s25-ultra-blue-thumbai.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26-12gb-256gb-xanh-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-s26-12gb-256gb-xanh-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26-fe-5g-blue-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-s26-fe-5g-blue-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26-fe.avif', 'assets/images/phones/samsung/samsung-galaxy-s26-fe.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26-plus-12gb-256gb-xanh-duong-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-s26-plus-12gb-256gb-xanh-duong-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26-ultra-12gb-256gb-tim-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-s26-ultra-12gb-256gb-tim-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26-ultra.avif', 'assets/images/phones/samsung/samsung-galaxy-s26-ultra.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-s26.avif', 'assets/images/phones/samsung/samsung-galaxy-s26.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-z-flip7-fe-white-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-z-flip7-fe-white-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-z-flip7-red-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-z-flip7-red-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-z-flip8-kem-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-z-flip8-kem-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-z-fold7-xanh-navy-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-z-fold7-xanh-navy-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-z-fold8-ultra-xam-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-z-fold8-ultra-xam-thumb.webp'),
  ('assets/images/phones/samsung/samsung-galaxy-z-fold8-xam-thumb.jpg', 'assets/images/phones/samsung/samsung-galaxy-z-fold8-xam-thumb.webp'),
  ('assets/images/phones/vivo/vivo-v60-5g-tim-thumb.jpg', 'assets/images/phones/vivo/vivo-v60-5g-tim-thumb.webp'),
  ('assets/images/phones/vivo/vivo-v60-lite-pink-thumbai.jpg', 'assets/images/phones/vivo/vivo-v60-lite-pink-thumbai.webp'),
  ('assets/images/phones/vivo/vivo-v70-8gb-256gb-vang-thumb.jpg', 'assets/images/phones/vivo/vivo-v70-8gb-256gb-vang-thumb.webp'),
  ('assets/images/phones/vivo/vivo-v70-fe-8gb-256gb-bac-thumb.jpg', 'assets/images/phones/vivo/vivo-v70-fe-8gb-256gb-bac-thumb.webp'),
  ('assets/images/phones/vivo/vivo-v80-fe-vang-hong-thumbai171034.jpg', 'assets/images/phones/vivo/vivo-v80-fe-vang-hong-thumbai171034.webp'),
  ('assets/images/phones/vivo/vivo-v80-lite-black-thumbn.jpg', 'assets/images/phones/vivo/vivo-v80-lite-black-thumbn.webp'),
  ('assets/images/phones/vivo/vivo-v80-xanh-tim-thumbai170957.jpg', 'assets/images/phones/vivo/vivo-v80-xanh-tim-thumbai170957.webp'),
  ('assets/images/phones/vivo/vivo-x300-pro-nau-thumb.jpg', 'assets/images/phones/vivo/vivo-x300-pro-nau-thumb.webp'),
  ('assets/images/phones/vivo/vivo-x300-ultra-den-thumb.jpg', 'assets/images/phones/vivo/vivo-x300-ultra-den-thumb.webp'),
  ('assets/images/phones/vivo/vivo-x500-pro-max-cam-thumb162025.jpg', 'assets/images/phones/vivo/vivo-x500-pro-max-cam-thumb162025.webp'),
  ('assets/images/phones/vivo/vivo-x500-trang-thumb160202.jpg', 'assets/images/phones/vivo/vivo-x500-trang-thumb160202.webp'),
  ('assets/images/phones/vivo/vivo-y05-xanh-den-thumb.jpg', 'assets/images/phones/vivo/vivo-y05-xanh-den-thumb.webp'),
  ('assets/images/phones/vivo/vivo-y05e-den-thumb.jpg', 'assets/images/phones/vivo/vivo-y05e-den-thumb.webp'),
  ('assets/images/phones/vivo/vivo-y11d-den-thumb.jpg', 'assets/images/phones/vivo/vivo-y11d-den-thumb.webp'),
  ('assets/images/phones/vivo/vivo-y32-den-thumb-600x600132019.jpg', 'assets/images/phones/vivo/vivo-y32-den-thumb-600x600132019.webp'),
  ('assets/images/phones/vivo/vivo-y32-do-thumb-600x600132017.jpg', 'assets/images/phones/vivo/vivo-y32-do-thumb-600x600132017.webp'),
  ('assets/images/phones/vivo/vivo-y39-5g-xanh-thumb.jpg', 'assets/images/phones/vivo/vivo-y39-5g-xanh-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-17t-5g-tim-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-17t-5g-tim-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-17t-pro-5g-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-17t-pro-5g-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-18-pro-do-thumbn221745.jpg', 'assets/images/phones/xiaomi/xiaomi-18-pro-do-thumbn221745.webp'),
  ('assets/images/phones/xiaomi/xiaomi-18-pro-max-do-thumbn222457.jpg', 'assets/images/phones/xiaomi/xiaomi-18-pro-max-do-thumbn222457.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-c71-4gb-64gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-poco-c71-4gb-64gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-c95-pro-blue-thumb155713.jpg', 'assets/images/phones/xiaomi/xiaomi-poco-c95-pro-blue-thumb155713.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-f9-ultra-5g-do-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-poco-f9-ultra-5g-do-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-m8-8gb-512gb-xanh-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-poco-m8-8gb-512gb-xanh-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-x7-pro-12-256gb-vang-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-poco-x7-pro-12-256gb-vang-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-x8-pro-8gb-256gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-poco-x8-pro-8gb-256gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-poco-x8s-den-thumb110418.png', 'assets/images/phones/xiaomi/xiaomi-poco-x8s-den-thumb110418.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-15-5g-4gb-128gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-15-5g-4gb-128gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-17-5g-black-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-17-5g-black-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-17-green-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-17-green-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-a7-3gb-64gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-a7-3gb-64gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-a7-pro-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-a7-pro-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-15-pro-5g-8gb-256gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-15-pro-5g-8gb-256gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-15-pro-8gb-256gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-15-pro-8gb-256gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-15-pro-plus-5g-12gb-256gb-den-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-15-pro-plus-5g-12gb-256gb-den-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-17-4g-black-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-17-4g-black-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-17-5g-black-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-17-5g-black-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-17-pro-5g-purple-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-17-pro-5g-purple-thumb.webp'),
  ('assets/images/phones/xiaomi/xiaomi-redmi-note-17-pro-max-5g-black-thumb.jpg', 'assets/images/phones/xiaomi/xiaomi-redmi-note-17-pro-max-5g-black-thumb.webp')
ON CONFLICT (old_path) DO NOTHING;

-- Cot text image (text)
UPDATE public.products p
SET "image" = replace(p."image", m.old_path, m.new_path)
FROM _tw_img_map m
WHERE p."image" = m.old_path
   OR p."image" = './' || m.old_path
   OR p."image" = '/' || m.old_path;

-- Cot JSON variants (jsonb)
DO $$
DECLARE rec record; m record; s text; s_new text; changed boolean;
BEGIN
  FOR rec IN SELECT "id" AS pk, "variants" AS val FROM public.products WHERE "variants" IS NOT NULL LOOP
    s := rec.val::text; changed := false;
    FOR m IN SELECT old_path, new_path FROM _tw_img_map LOOP
      IF strpos(s, m.old_path) > 0 THEN
        s_new := replace(s, '"' || m.old_path || '"', '"' || m.new_path || '"');
        s_new := replace(s_new, '"./' || m.old_path || '"', '"./' || m.new_path || '"');
        s_new := replace(s_new, '"/' || m.old_path || '"', '"/' || m.new_path || '"');
        IF s_new <> s THEN s := s_new; changed := true; END IF;
      END IF;
    END LOOP;
    IF changed THEN
      UPDATE public.products SET "variants" = s::jsonb WHERE "id" = rec.pk;
    END IF;
  END LOOP;
END $$;

-- Cot JSON colors (jsonb)
DO $$
DECLARE rec record; m record; s text; s_new text; changed boolean;
BEGIN
  FOR rec IN SELECT "id" AS pk, "colors" AS val FROM public.products WHERE "colors" IS NOT NULL LOOP
    s := rec.val::text; changed := false;
    FOR m IN SELECT old_path, new_path FROM _tw_img_map LOOP
      IF strpos(s, m.old_path) > 0 THEN
        s_new := replace(s, '"' || m.old_path || '"', '"' || m.new_path || '"');
        s_new := replace(s_new, '"./' || m.old_path || '"', '"./' || m.new_path || '"');
        s_new := replace(s_new, '"/' || m.old_path || '"', '"/' || m.new_path || '"');
        IF s_new <> s THEN s := s_new; changed := true; END IF;
      END IF;
    END LOOP;
    IF changed THEN
      UPDATE public.products SET "colors" = s::jsonb WHERE "id" = rec.pk;
    END IF;
  END LOOP;
END $$;

COMMIT;

-- Kiem tra cuoi: phai hien so_dong_con_duong_dan_cu = 0
SELECT count(*) AS so_dong_con_duong_dan_cu
FROM public.products p
WHERE EXISTS (
  SELECT 1 FROM _tw_img_map m
  WHERE strpos(row_to_json(p)::text, '"' || m.old_path || '"') > 0
     OR strpos(row_to_json(p)::text, '"./' || m.old_path || '"') > 0
     OR strpos(row_to_json(p)::text, '"/' || m.old_path || '"') > 0
);
