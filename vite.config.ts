import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Đảm bảo process.env hoạt động để tránh lỗi thư viện cũ hoặc code dùng process.env
    'process.env': process.env
  }
});