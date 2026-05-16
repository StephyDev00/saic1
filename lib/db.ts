import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "store.db");

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    initSchema(db);
    seedIfEmpty(db);
  }
  return db;
}

function initSchema(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price INTEGER NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT,
      stock INTEGER DEFAULT 100
    )
  `);
}

const PRODUCTS = [
  {
    name: "African Print Wrap Top",
    description: "A vibrant wrap top featuring bold African print fabric with rich colors and patterns.",
    price: 4500,
    category: "Tops",
    image_url: "https://placehold.co/400x500/D4A017/2C1A0E?text=Wrap+Top",
  },
  {
    name: "African Print Blouse",
    description: "Elegant blouse with traditional African print patterns, perfect for any occasion.",
    price: 3800,
    category: "Tops",
    image_url: "https://placehold.co/400x500/2E8B57/FDF5E6?text=Blouse",
  },
  {
    name: "African Print Embroidered Top",
    description: "Handcrafted top with intricate embroidery and striking African print details.",
    price: 5200,
    category: "Tops",
    image_url: "https://placehold.co/400x500/C41E3A/FDF5E6?text=Embroidered+Top",
  },
  {
    name: "African Print Straight-Leg Pants",
    description: "Classic straight-leg trousers in striking African print fabric for a bold look.",
    price: 6500,
    category: "Pants",
    image_url: "https://placehold.co/400x500/D4A017/2C1A0E?text=Straight+Pants",
  },
  {
    name: "African Print Joggers",
    description: "Comfortable joggers with African print for a casual-chic everyday look.",
    price: 5500,
    category: "Pants",
    image_url: "https://placehold.co/400x500/2C1A0E/D4A017?text=Joggers",
  },
  {
    name: "African Print Wide-Leg Trousers",
    description: "Bold wide-leg trousers that celebrate African textile artistry with flowing silhouettes.",
    price: 7000,
    category: "Pants",
    image_url: "https://placehold.co/400x500/2E8B57/FDF5E6?text=Wide+Trousers",
  },
  {
    name: "African Print Tunic Dress",
    description: "A flowing tunic dress in beautiful African print fabric, effortlessly stylish.",
    price: 7500,
    category: "Tunics",
    image_url: "https://placehold.co/400x500/C41E3A/FDF5E6?text=Tunic+Dress",
  },
  {
    name: "African Print Long Tunic",
    description: "Long-length tunic perfect for any occasion, with rich African print and comfortable fit.",
    price: 6000,
    category: "Tunics",
    image_url: "https://placehold.co/400x500/D4A017/2C1A0E?text=Long+Tunic",
  },
  {
    name: "African Print Belted Tunic",
    description: "Stylish belted tunic that highlights your silhouette with vibrant African flair.",
    price: 6500,
    category: "Tunics",
    image_url: "https://placehold.co/400x500/2C1A0E/D4A017?text=Belted+Tunic",
  },
  {
    name: "African Print Headwrap",
    description: "Traditional headwrap in vibrant African print fabric, a timeless accessory.",
    price: 2500,
    category: "Others",
    image_url: "https://placehold.co/400x500/2E8B57/FDF5E6?text=Headwrap",
  },
  {
    name: "African Print Tote Bag",
    description: "Durable tote bag made from authentic African print fabric, spacious and stylish.",
    price: 4000,
    category: "Others",
    image_url: "https://placehold.co/400x500/D4A017/2C1A0E?text=Tote+Bag",
  },
  {
    name: "African Print Woven Belt",
    description: "Handwoven belt with traditional African print patterns to complete any outfit.",
    price: 3000,
    category: "Others",
    image_url: "https://placehold.co/400x500/C41E3A/FDF5E6?text=Woven+Belt",
  },
];

function seedIfEmpty(database: Database.Database) {
  const row = database
    .prepare("SELECT COUNT(*) as count FROM products")
    .get() as { count: number };
  if (row.count > 0) return;

  const insert = database.prepare(
    "INSERT INTO products (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)"
  );
  const insertMany = database.transaction(() => {
    for (const p of PRODUCTS) {
      insert.run(p.name, p.description, p.price, p.category, p.image_url);
    }
  });
  insertMany();
}

export default getDb;
