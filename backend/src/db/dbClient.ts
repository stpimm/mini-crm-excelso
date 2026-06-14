import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { Customer, Order } from "@crm/schemas";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "db.json");

export interface DatabaseSchema {
  customers: Customer[];
  orders: Order[];
}

export async function readDb(): Promise<DatabaseSchema> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data) as DatabaseSchema;
  } catch (error) {
    const initialData: DatabaseSchema = { customers: [], orders: [] };
    await writeDb(initialData);
    return initialData;
  }
}

export async function writeDb(data: DatabaseSchema): Promise<void> {
  const tempPath = `${DB_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tempPath, DB_PATH);
}
