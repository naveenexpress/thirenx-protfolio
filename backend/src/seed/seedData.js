import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from '../config/db.js';
import { ensureSeeded } from './ensureSeeded.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const forceReset = process.argv.includes('--reset');

connectDB()
  .then(() => ensureSeeded({ forceReset }))
  .then(async () => {
    console.log('Database seeded successfully.');
    await mongoose.connection.close();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('Seed failed:', err.message);
    await mongoose.connection.close();
    process.exit(1);
  });
