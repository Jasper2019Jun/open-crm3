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
          'primary-color': '#4361ee',
          'layout-body-background': '#f8f9fa',
          'layout-header-background': '#ffffff',
          'layout-sider-background': '#ffffff',
          'menu-dark-bg': '#ffffff',
          'menu-dark-submenu-bg': '#f8f9fa',
          'menu-dark-color': '#333333',
          'menu-dark-selected-item-bg': '#e6f7ff',
          'menu-dark-selected-item-text-color': '#4361ee',
          'text-color': '#333333',
          'text-color-secondary': '#666666',
          'border-color-base': '#e8e8e8',
          'btn-primary-bg': '#4361ee',
          'btn-primary-border': '#4361ee',
          'btn-primary-hover-bg': '#3a0ca3',
          'btn-primary-hover-border': '#3a0ca3',
          'card-background': '#ffffff',
          'card-border-radius': '12px',
          'box-shadow-base': '0 2px 8px rgba(0, 0, 0, 0.08)'
        }
      }
    }
  }
})
