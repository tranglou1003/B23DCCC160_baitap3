import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mockApiPlugin } from './mock/mockApiPlugin';

// mockApiPlugin: API giả lập GET /api/products chạy ngay trong dev server (và vite preview)
export default defineConfig({
  plugins: [react(), mockApiPlugin()],
});
