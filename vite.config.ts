import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          login: path.resolve(__dirname, 'login.html'),
          home: path.resolve(__dirname, 'home.html'),
          studentDashboard: path.resolve(__dirname, 'student-dashboard.html'),
          companies: path.resolve(__dirname, 'companies.html'),
          placements: path.resolve(__dirname, 'placements.html'),
          application: path.resolve(__dirname, 'application.html'),
          adminDashboard: path.resolve(__dirname, 'admin-dashboard.html'),
          students: path.resolve(__dirname, 'students.html'),
          results: path.resolve(__dirname, 'results.html'),
        },
      },
    },
    server: {
      allowedHosts: true as true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
