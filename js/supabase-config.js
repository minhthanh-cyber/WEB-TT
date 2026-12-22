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
    url: "https://iwzobythpyrpamrvvgle.supabase.co",
    anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3em9ieXRocHlycGFtcnZ2Z2xlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4MzgxMzAsImV4cCI6MjExMzQxNDEzMH0.12B3YqZWghPinTxbszO_ydf8lpzbJBz0n0PwGr_dnNM",
    // Tùy chọn: đường dẫn redirect mặc định sau khi đăng nhập Google OAuth
    oauthRedirectPath: "/account.html",
  };
})(window);

/* WEB-TT UNIFIED SUPABASE BRIDGE */
if (typeof window !== 'undefined') {
  window.WEBTT_SUPABASE_URL = window.WEBTT_SUPABASE_URL || window.SUPABASE_CONFIG.url;
  window.WEBTT_SUPABASE_ANON_KEY = window.WEBTT_SUPABASE_ANON_KEY || window.SUPABASE_CONFIG.anonKey;
}
