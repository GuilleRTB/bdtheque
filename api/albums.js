// Côté serveur uniquement : DATABASE_URL et APP_PASSWORD ne vont jamais dans le navigateur.
import { createHash, timingSafeEqual } from 'node:crypto';
import pg from 'pg';

let pool, ready;
function db() {
  pool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
  ready ??= pool
    .query('CREATE TABLE IF NOT EXISTS albums (id text PRIMARY KEY, data jsonb NOT NULL)')
    .catch((e) => { ready = undefined; throw e; });
  return ready.then(() => pool);
}

const hash = (s) => createHash('sha256').update(s).digest();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const expected = process.env.APP_PASSWORD;
  // Sans mot de passe configuré, tout reste fermé.
  if (!expected) return res.status(503).json({ error: 'APP_PASSWORD n’est pas configuré sur le serveur.' });
  let given = '';
  try { given = decodeURIComponent(req.headers['x-password'] || ''); } catch {}
  if (!timingSafeEqual(hash(given), hash(expected))) return res.status(401).json({ error: 'Mot de passe incorrect.' });

  try {
    if (req.method === 'GET') {
      const { rows } = await (await db()).query('SELECT id, data FROM albums');
      return res.status(200).json({ albums: Object.fromEntries(rows.map((r) => [r.id, r.data])) });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });

    // { albums: { id: fiche } } ; une fiche à null supprime l'album.
    const entries = Object.entries(req.body?.albums ?? {});
    const valid = entries.length > 0 && entries.length <= 500 && entries.every(
      ([id, a]) => id.length <= 100 && (a === null || (typeof a === 'object' && !Array.isArray(a))));
    if (!valid) return res.status(400).json({ error: 'Données invalides.' });

    const removed = entries.filter(([, a]) => a === null).map(([id]) => id);
    const saved = entries.filter(([, a]) => a !== null).map(([id, data]) => ({ id, data }));
    const client = await (await db()).connect();
    try {
      await client.query('BEGIN');
      if (removed.length) await client.query('DELETE FROM albums WHERE id = ANY($1)', [removed]);
      if (saved.length) await client.query(
        `INSERT INTO albums (id, data) SELECT id, data FROM jsonb_to_recordset($1::jsonb) AS t(id text, data jsonb)
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`, [JSON.stringify(saved)]);
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'La base de données ne répond pas.' });
  }
}
