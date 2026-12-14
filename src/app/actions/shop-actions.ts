
'use server';

import fs from 'fs';
import path from 'path';

/**
 * @fileOverview Server Actions for shared shop data.
 * This provides a simple persistent store without needing an external database.
 * Note: In a large-scale production app, use a real database (Postgres/Redis/etc).
 */

const STORE_PATH = path.join(process.cwd(), 'shop_data.json');

// Initialize store if it doesn't exist
function ensureStore() {
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify({
      narammala: "",
      galgamuwa: ""
    }));
  }
}

export async function getShopCodeword(shop: string) {
  try {
    ensureStore();
    const data = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
    return data[shop.toLowerCase()] || "";
  } catch (e) {
    console.error("Error reading shop data:", e);
    return "";
  }
}

export async function setShopCodeword(shop: string, codeword: string) {
  try {
    ensureStore();
    const data = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
    data[shop.toLowerCase()] = codeword.toUpperCase().trim();
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
    return { success: true };
  } catch (e) {
    console.error("Error writing shop data:", e);
    return { success: false };
  }
}
