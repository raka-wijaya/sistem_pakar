import fs from 'fs';
import path from 'path';
import mysql, { RowDataPacket } from 'mysql2/promise';

interface KerusakanRow extends RowDataPacket {
  id: number;
  kode_kerusakan: string;
}

interface GejalaRow extends RowDataPacket {
  id: number;
  kode_gejala: string;
}

interface AturanRow extends RowDataPacket {
  id: number;
}

async function seed() {
  const host = process.env.MYSQL_HOST || 'localhost';
  const port = Number(process.env.MYSQL_PORT) || 3306;
  const user = process.env.MYSQL_USER || 'root';
  const password = process.env.MYSQL_PASSWORD || '';
  const database = process.env.MYSQL_DATABASE || 'sistem_pakar_laptop';

  console.log(`🔌 Menghubungkan ke MySQL (${host}:${port}) sebagai '${user}'...`);

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
  });

  try {
    const schemaPath = path.join(__dirname, '..', 'lib', 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
    console.log('📦 Membuat database dan tabel dari schema.sql...');
    await connection.query(schemaSql);
    console.log('✅ Skema tabel berhasil dibuat!');

    await connection.changeUser({ database });

    const {
      DAFTAR_GEJALA_DEFAULT,
      DAFTAR_KERUSAKAN_DEFAULT,
      DAFTAR_ATURAN_DEFAULT,
    } = await import('../lib/knowledge-base');

    console.log('📥 Memasukkan data gejala...');
    for (const g of DAFTAR_GEJALA_DEFAULT) {
      await connection.execute(
        `INSERT INTO gejala (kode_gejala, nama_gejala, kategori, aktif)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE 
           nama_gejala = VALUES(nama_gejala),
           kategori = VALUES(kategori),
           aktif = VALUES(aktif)`,
        [g.kode, g.nama, g.kategori, g.aktif ? 1 : 0]
      );
    }

    console.log('📥 Memasukkan data kerusakan...');
    for (const k of DAFTAR_KERUSAKAN_DEFAULT) {
      await connection.execute(
        `INSERT INTO kerusakan (kode_kerusakan, nama_kerusakan, deskripsi, solusi, tingkat_keparahan, aktif)
         VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE 
           nama_kerusakan = VALUES(nama_kerusakan),
           deskripsi = VALUES(deskripsi),
           solusi = VALUES(solusi),
           tingkat_keparahan = VALUES(tingkat_keparahan),
           aktif = VALUES(aktif)`,
        [k.kode, k.nama, k.deskripsi, k.solusi, k.tingkatKeparahan ?? 'sedang', k.aktif ? 1 : 0]
      );
    }

    const [rowsKerusakan] = await connection.execute<KerusakanRow[]>(
      `SELECT id, kode_kerusakan FROM kerusakan`
    );
    const kerusakanMap = new Map<string, number>();
    for (const r of rowsKerusakan) {
      kerusakanMap.set(r.kode_kerusakan, r.id);
    }

    const [rowsGejala] = await connection.execute<GejalaRow[]>(
      `SELECT id, kode_gejala FROM gejala`
    );
    const gejalaMap = new Map<string, number>();
    for (const r of rowsGejala) {
      gejalaMap.set(r.kode_gejala, r.id);
    }

    console.log('📥 Memasukkan data aturan dan relasi aturan-gejala...');
    for (const a of DAFTAR_ATURAN_DEFAULT) {
      const kerusakanId = kerusakanMap.get(a.kesimpulanKerusakanKode);
      if (!kerusakanId) continue;

      await connection.execute(
        `INSERT INTO aturan (kode_aturan, kerusakan_id, nama_aturan, aktif)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE 
           kerusakan_id = VALUES(kerusakan_id),
           nama_aturan = VALUES(nama_aturan),
           aktif = VALUES(aktif)`,
        [a.kode, kerusakanId, a.nama, a.aktif ? 1 : 0]
      );

      const [aturanRow] = await connection.execute<AturanRow[]>(
        `SELECT id FROM aturan WHERE kode_aturan = ?`,
        [a.kode]
      );
      const aturanId = aturanRow[0]?.id;

      if (aturanId) {
        await connection.execute(`DELETE FROM aturan_gejala WHERE aturan_id = ?`, [aturanId]);

        for (const kodeG of a.kondisiGejalaKode) {
          const gejalaId = gejalaMap.get(kodeG);
          if (gejalaId) {
            await connection.execute(
              `INSERT IGNORE INTO aturan_gejala (aturan_id, gejala_id) VALUES (?, ?)`,
              [aturanId, gejalaId]
            );
          }
        }
      }
    }

    console.log('🎉 Selesai! Semua data (Gejala, Kerusakan, dan Aturan) berhasil dimasukkan ke database MySQL.');
  } catch (err) {
    console.error('❌ Terjadi kesalahan saat seeding:', err);
  } finally {
    await connection.end();
  }
}

seed();
