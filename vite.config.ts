import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import vitePluginImp from 'vite-plugin-imp';

export default defineConfig({
  plugins: [
    react(),
    vitePluginImp({
      libList: [
        {
          libName: 'antd',
          style: (name) => `antd/es/${name}/style`,
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {
          '@primary-color': '#ff6b9d',
          '@link-color': '#ff6b9d',
          '@success-color': '#ff9a8b',
          '@warning-color': '#ffce56',
          '@error-color': '#f56c6c',
          '@border-color-base': '#ffccd5',
          '@background-color-base': '#fff0f3',
        },
      },
    },
  },
  server: {
    proxy: {
      // 匹配所有以/api开头的请求
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        // 确保rewrite正确：把/api替换为空字符串
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});