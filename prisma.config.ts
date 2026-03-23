import { defineConfig } from '@prisma/config';
import dotenv from 'dotenv';
import path from 'path';

// Load DATABASE_URL from .env
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
