import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {
          'primary-color': '#1890ff',
          'layout-body-background': '#f8f9fa',
          'layout-header-background': '#ffffff',
          'layout-sider-background': '#ffffff',
          'menu-dark-bg': '#ffffff',
          'menu-dark-submenu-bg': '#f8f9fa',
          'menu-dark-color': '#333333',
          'menu-dark-selected-item-bg': '#e6f7ff',
          'menu-dark-selected-item-text-color': '#1890ff',
          'text-color': '#333333',
          'text-color-secondary': '#666666',
          'border-color-base': '#e8e8e8',
          'btn-primary-bg': '#1890ff',
          'btn-primary-border': '#1890ff',
          'btn-primary-hover-bg': '#40a9ff',
          'btn-primary-hover-border': '#40a9ff',
          'card-background': '#ffffff',
          'card-border-radius': '12px',
          'box-shadow-base': '0 2px 8px rgba(0, 0, 0, 0.08)'
        }
      }
    }
  }
})
