import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true, // Разрешает доступ через сеть (для VPN)
    port: 5173,
    strictPort: false, // Если порт занят, попробует другой
    open: false, // Не открывать браузер автоматически
  },
});

