/**
 * THANH WIND (WEB-TT) — CẤU HÌNH SUPABASE CÔNG KHAI (CLIENT-SIDE)
 *
 * Chỉ điền 2 giá trị CÔNG KHAI (Publishable / anon key) lấy từ:
 *   Supabase Dashboard → Project Settings → API
 *
 * ⚠️ TUYỆT ĐỐI KHÔNG dán `service_role` key / secret key vào file này!
 * Mọi bảo mật ghi/xóa đều được kiểm soát bởi Row Level Security (RLS)
 * trong `supabase/schema.sql`.
 */
(function (window) {
  "use strict";

  window.SUPABASE_CONFIG = {
    url: "YOUR_SUPABASE_URL",
    anonKey: "YOUR_SUPABASE_ANON_KEY",
    // Tùy chọn: đường dẫn redirect mặc định sau khi đăng nhập Google OAuth
    oauthRedirectPath: "/account.html",
  };
})(window);
