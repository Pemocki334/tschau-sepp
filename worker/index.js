// Bestenliste von tschausepp.ch. Alles ausser /api/ liefert Cloudflare direkt aus public/ aus.
const START = 40, SEKUNDEN = 20; // Guthaben gegen Schummeln: hoechstens ein Ergebnis pro 20 s, 40 auf Vorrat
const SPERRE = ['arschloch', 'hurensohn', 'wixer', 'wichser', 'fotze', 'schlampe', 'missgeburt', 'hitler', 'nazi', 'nigger', 'neger', 'fuck', 'cunt', 'penis', 'vagina', 'porn', 'siegheil', 'schwuchtel', 'kanake'];
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', $: 's', '@': 'a', '!': 'i' };

export function name(roh) {
  const n = [...String(roh ?? '').normalize('NFC').replace(/[^\p{L}\p{N} ._'-]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 14).join('').trim();
  const flach = [...n.toLowerCase()].map(c => LEET[c] ?? c).join('').replace(/[^a-zäöü]/g, '');
  return n && !SPERRE.some(w => flach.includes(w)) ? n : null;
}
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const idOk = id => typeof id === 'string' && /^[0-9a-f]{32}$/.test(id);

export class Board {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.neu = new Map(); // neue Eintraege pro Absender und Stunde, nur im Arbeitsspeicher
    this.sql.exec(`CREATE TABLE IF NOT EXISTS spieler(
      id TEXT PRIMARY KEY, name TEXT NOT NULL, runden INTEGER NOT NULL DEFAULT 0, partien INTEGER NOT NULL DEFAULT 0,
      serie INTEGER NOT NULL DEFAULT 0, lauf INTEGER NOT NULL DEFAULT 0, gespielt INTEGER NOT NULL DEFAULT 0,
      guthaben REAL NOT NULL, zeit INTEGER NOT NULL)`);
  }
  eine(q, ...p) { return this.sql.exec(q, ...p).toArray()[0]; }
  platz(id) {
    const s = this.eine('SELECT * FROM spieler WHERE id=?', id), o = {};
    if (s) for (const k of ['runden', 'partien', 'serie']) if (s[k]) o[k] = { wert: s[k], platz: this.eine(`SELECT COUNT(*) AS c FROM spieler WHERE ${k}>?`, s[k]).c + 1 };
    return o;
  }
  async fetch(req) {
    const pfad = new URL(req.url).pathname;
    if (req.method !== 'POST') return json({ fehler: 'methode' }, 405);
    const roh = await req.text(); if (roh.length > 8000) return json({ fehler: 'gross' }, 413);
    let b; try { b = JSON.parse(roh); } catch { return json({ fehler: 'format' }, 400); }
    if (!b || typeof b !== 'object') return json({ fehler: 'format' }, 400);
    const jetzt = Date.now();
    if (pfad === '/api/liste') {
      const o = {};
      for (const k of ['runden', 'partien', 'serie'])
        o[k] = this.sql.exec(`SELECT id,name,${k} AS wert FROM spieler WHERE ${k}>0 ORDER BY ${k} DESC, gespielt ASC, zeit ASC LIMIT 25`).toArray().map(z => ({ name: z.name, wert: z.wert, ich: idOk(b.id) && z.id === b.id }));
      return json({ ...o, ich: idOk(b.id) ? this.platz(b.id) : {} });
    }
    if (!idOk(b.id)) return json({ fehler: 'id' }, 400);
    if (pfad === '/api/loeschen') { this.sql.exec('DELETE FROM spieler WHERE id=?', b.id); return json({ ok: true }); }
    if (pfad !== '/api/ergebnis') return json({ fehler: 'unbekannt' }, 404);
    const n = name(b.name); if (!n) return json({ fehler: 'name' }, 422);
    const liste = Array.isArray(b.ergebnisse) ? b.ergebnisse.slice(0, 40) : [];
    let s = this.eine('SELECT * FROM spieler WHERE id=?', b.id);
    if (!s) {
      const wer = (req.headers.get('cf-connecting-ip') || '?') + '|' + Math.floor(jetzt / 36e5), c = (this.neu.get(wer) || 0) + 1;
      if (c > 20) return json({ fehler: 'zuviel' }, 429);
      if (this.neu.size > 5000) this.neu.clear(); this.neu.set(wer, c);
      s = { runden: 0, partien: 0, serie: 0, lauf: 0, gespielt: 0, guthaben: START, zeit: jetzt };
    }
    s.guthaben = Math.min(START, s.guthaben + (jetzt - s.zeit) / 1000 / SEKUNDEN);
    for (const e of liste) {
      if (s.guthaben < 1) break; s.guthaben--; s.gespielt++;
      if (e && e.runde) { s.runden++; s.lauf++; if (s.lauf > s.serie) s.serie = s.lauf; } else s.lauf = 0;
      if (e && e.partie) s.partien++;
    }
    this.sql.exec(`INSERT INTO spieler(id,name,runden,partien,serie,lauf,gespielt,guthaben,zeit) VALUES(?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET name=excluded.name,runden=excluded.runden,partien=excluded.partien,serie=excluded.serie,lauf=excluded.lauf,gespielt=excluded.gespielt,guthaben=excluded.guthaben,zeit=excluded.zeit`,
      b.id, n, s.runden, s.partien, s.serie, s.lauf, s.gespielt, s.guthaben, jetzt);
    return json({ ok: true, ich: this.platz(b.id) });
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const von = req.headers.get('origin');
    if (von && von !== u.origin) return json({ fehler: 'herkunft' }, 403);
    return env.BOARD.get(env.BOARD.idFromName('alle')).fetch(req);
  }
};
