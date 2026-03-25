/**
 * Mock Data Store Utility
 * 
 * Simple file-based data persistence for mock server
 * PRODUCTION: Replace with real database (MongoDB, PostgreSQL, etc.)
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

// Read data from JSON file
export async function readData(filename) {
  await ensureDataDir();
  const filepath = path.join(DATA_DIR, `${filename}.json`);
  
  try {
    const data = await fs.readFile(filepath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

// Write data to JSON file
export async function writeData(filename, data) {
  await ensureDataDir();
  const filepath = path.join(DATA_DIR, `${filename}.json`);
  await fs.writeFile(filepath, JSON.stringify(data, null, 2), 'utf8');
}

// Initialize default data files
export async function initializeData() {
  await ensureDataDir();
  
  const defaultFiles = {
    users: [],
    sessions: [],
    vendors: [],
    orders: [],
    kyc: [],
    analytics: []
  };

  for (const [filename, defaultData] of Object.entries(defaultFiles)) {
    const filepath = path.join(DATA_DIR, `${filename}.json`);
    try {
      await fs.access(filepath);
    } catch {
      await writeData(filename, defaultData);
    }
  }
}

// Call initialization
initializeData().catch(console.error);