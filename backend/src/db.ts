import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;
const useDatabaseSsl =
  process.env.NODE_ENV === "production" || Boolean(databaseUrl?.includes("sslmode=require"));

// Create a connection pool using DATABASE_URL
const pool = new Pool({
  connectionString: databaseUrl,
  ssl: useDatabaseSsl ? { rejectUnauthorized: true } : false,
});

// Function to test the database connection
export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log("Database connected successfully");
    client.release();
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

export default pool;
