import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

const PROF_ROOT = '/Users/flozitzmann/Desktop/7. Semester OTH Rgb';

const VIDEO_MAP = {
  wp: '/Users/flozitzmann/Desktop/Lernen jetzt/1 Wirtschaftspolitik/3 Lernvideo WP - Seite für Seite.mp4',
  prm: '/Users/flozitzmann/Desktop/Lernen jetzt/2 Project Management/3 Lernvideo PRM - Seite für Seite.mp4',
  iuf: '/Users/flozitzmann/Desktop/Lernen jetzt/3 Internationale Unternehmensführung/3 Lernvideo IUF - Seite für Seite.mp4',
  cc: '/Users/flozitzmann/Desktop/Lernen jetzt/4 Corporate Communications/3 Lernvideo CC - Seite für Seite.mp4',
  ups: '/Users/flozitzmann/Desktop/Lernen jetzt/5 Unternehmensplanspiel/3 Lernvideo UPS - Seite für Seite.mp4',
};

function resolveNfdOrNfc(filePath) {
  if (fs.existsSync(filePath)) return filePath;
  const nfd = filePath.normalize('NFD');
  if (fs.existsSync(nfd)) return nfd;
  const nfc = filePath.normalize('NFC');
  if (fs.existsSync(nfc)) return nfc;
  return null;
}

function localMediaPlugin() {
  return {
    name: 'local-media-streamer',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();

        // 1. Official Professor PDFs from "7. Semester OTH Rgb"
        if (req.url.startsWith('/prof-pdf/')) {
          const rel = decodeURIComponent(req.url.replace('/prof-pdf/', '').split('?')[0].split('#')[0]);
          const target = path.resolve(PROF_ROOT, rel);
          if (!target.startsWith(path.resolve(PROF_ROOT))) {
            res.statusCode = 403;
            res.end('Forbidden');
            return;
          }
          const resolved = resolveNfdOrNfc(target);
          if (!resolved) {
            res.statusCode = 404;
            res.end('PDF not found');
            return;
          }
          const stat = fs.statSync(resolved);
          res.writeHead(200, {
            'Content-Type': 'application/pdf',
            'Content-Length': stat.size,
            'Content-Disposition': 'inline',
          });
          fs.createReadStream(resolved).pipe(res);
          return;
        }

        // 2. Optional Video Chapters
        if (req.url.startsWith('/local-video/')) {
          const key = req.url.replace('/local-video/', '').split('?')[0];
          const rawPath = VIDEO_MAP[key];
          const filePath = rawPath ? resolveNfdOrNfc(rawPath) : null;
          if (!filePath) {
            res.statusCode = 404;
            res.end('Video not found');
            return;
          }
          const stat = fs.statSync(filePath);
          const total = stat.size;
          const range = req.headers.range;
          if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : Math.min(start + 2 * 1024 * 1024, total - 1);
            const chunksize = end - start + 1;
            res.writeHead(206, {
              'Content-Range': `bytes ${start}-${end}/${total}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': chunksize,
              'Content-Type': 'video/mp4',
            });
            fs.createReadStream(filePath, { start, end }).pipe(res);
          } else {
            res.writeHead(200, {
              'Content-Length': total,
              'Content-Type': 'video/mp4',
              'Accept-Ranges': 'bytes',
            });
            fs.createReadStream(filePath).pipe(res);
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localMediaPlugin()],
});
