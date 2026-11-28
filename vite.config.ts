import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

// Custom plugin to serve existing workspace folders directly (logo, thumbnails, ai-creations, payment)
function serveStudioAssets() {
  return {
    name: 'serve-studio-assets',
    configureServer(server: any) {
      const assetFolders = ['logo', 'thumbnails', 'ai-creations', 'payment', 'images'];
      
      assetFolders.forEach(folder => {
        server.middlewares.use(`/${folder}`, (req: any, res: any, next: any) => {
          try {
            const rawUrl = req.url || '';
            const decodedPath = decodeURIComponent(rawUrl.split('?')[0]);
            let filePath = path.join(process.cwd(), folder, decodedPath);
            if (!fs.existsSync(filePath)) {
              filePath = path.join(process.cwd(), 'public', folder, decodedPath);
            }

            if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
              const ext = path.extname(filePath).toLowerCase();
              const mimeMap: Record<string, string> = {
                '.jpg': 'image/jpeg',
                '.jpeg': 'image/jpeg',
                '.png': 'image/png',
                '.webp': 'image/webp',
                '.mp4': 'video/mp4',
                '.webm': 'video/webm'
              };

              const contentType = mimeMap[ext] || 'application/octet-stream';
              const stat = fs.statSync(filePath);
              const totalSize = stat.size;

              // Video streaming support for MP4 files
              const range = req.headers.range;
              if (range && ext === '.mp4') {
                const parts = range.replace(/bytes=/, "").split("-");
                const start = parseInt(parts[0], 10);
                const end = parts[1] ? parseInt(parts[1], 10) : totalSize - 1;
                const chunksize = (end - start) + 1;
                const file = fs.createReadStream(filePath, { start, end });
                res.writeHead(206, {
                  'Content-Range': `bytes ${start}-${end}/${totalSize}`,
                  'Accept-Ranges': 'bytes',
                  'Content-Length': chunksize,
                  'Content-Type': contentType,
                });
                file.pipe(res);
                return;
              }

              res.setHeader('Content-Type', contentType);
              res.setHeader('Content-Length', totalSize);
              res.setHeader('Cache-Control', 'public, max-age=3600');
              fs.createReadStream(filePath).pipe(res);
              return;
            }
          } catch (err) {
            console.error('Error serving asset:', err);
          }
          next();
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), serveStudioAssets()],
  server: {
    port: 5173,
    watch: {
      ignored: ['**/data/**', '**/*.mp4', '**/*.mkv', '**/*.avi']
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
