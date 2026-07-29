import multer from 'multer';
import path from 'node:path';
import crypto from 'node:crypto';
import { promises as fs } from 'node:fs';
import config from './config';

const storage = multer.diskStorage({
    destination: async (_req, _file, cb) => {
        const destDir = path.join(config.publicPath, 'uploads');
        await fs.mkdir(destDir, { recursive: true });
        cb(null, destDir);
    },
    filename: (_req, file, cb) => {
        const extension = path.extname(file.originalname);
        cb(null, 'images/' + crypto.randomUUID() + extension);
    },
});

export const upload = multer({ storage });