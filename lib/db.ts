import mysql, { Pool } from 'mysql2/promise';

let pool: Pool | null = null;

export function getDatabasePool(): Pool | null {
  // Hanya inisialisasi jika environment variables MySQL didefinisikan
  if (
    !process.env.MYSQL_HOST &&
    !process.env.MYSQL_USER &&
    !process.env.MYSQL_DATABASE
  ) {
    return null;
  }

  if (!pool) {
    try {
      pool = mysql.createPool({
        host: process.env.MYSQL_HOST || 'localhost',
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || '',
        database: process.env.MYSQL_DATABASE || 'sistem_pakar_laptop',
        port: Number(process.env.MYSQL_PORT) || 3306,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });
    } catch (err) {
      console.warn('Inisialisasi pool MySQL gagal, fallback ke in-memory knowledge base:', err);
      return null;
    }
  }

  return pool;
}

