// Prueft die Bestenliste mit einer echten SQLite-Datenbank: node test/worker.mjs
import { DatabaseSync } from 'node:sqlite'; import assert from 'node:assert';
import W, { Board, name } from '../worker/index.js';
export const umgebung = (assets) => {
  const db = new DatabaseSync(':memory:'), sql = { exec: (q, ...p) => { const s = db.prepare(q); const r = /^\s*SELECT/i.test(q) ? s.all(...p) : (s.run(...p), []); return { toArray: () => r }; } };
  const b = new Board({ storage: { sql } }); return { db, ASSETS: assets, BOARD: { idFromName: x => x, get: () => b } };
};
if (process.argv[1].endsWith('worker.mjs')) {
  const env = umgebung({ fetch: () => new Response('datei') }), id = c => c.repeat(32);
  const post = async (p, o, h = {}) => { const r = await W.fetch(new Request('https://tschausepp.ch/api/' + p, { method: 'POST', body: typeof o === 'string' ? o : JSON.stringify(o), headers: h }), env); return [r.status, await r.json()]; };
  assert.equal(name('  Dävid   <b>  '), 'Dävid b'); assert.equal(name('H1tler'), null); assert.equal(name(''), null); assert.equal(name('Grossvater Hansueli').length, 14);
  let [s, r] = await post('ergebnis', { id: id('a'), name: 'David', ergebnisse: [{ runde: 1 }, { runde: 1 }, { runde: 0 }, { runde: 1, partie: 1 }] });
  assert.equal(s, 200); assert.deepEqual(r.ich, { runden: { wert: 3, platz: 1 }, partien: { wert: 1, platz: 1 }, serie: { wert: 2, platz: 1 } });
  await post('ergebnis', { id: id('b'), name: 'Vreni', ergebnisse: Array(4).fill({ runde: 1 }) });
  [s, r] = await post('liste', { id: id('a') }); assert.deepEqual(r.runden, [{ name: 'Vreni', wert: 4, ich: false }, { name: 'David', wert: 3, ich: true }]); assert.equal(r.ich.runden.platz, 2); assert(!JSON.stringify(r).includes('aaaa'));
  // Schummeln: mehr als das Guthaben zaehlt nicht
  for (let i = 0; i < 4; i++) await post('ergebnis', { id: id('c'), name: 'Schummler', ergebnisse: Array(40).fill({ runde: 1 }) });
  [s, r] = await post('liste', {}); assert.equal(r.runden[0].wert, 40);
  assert.equal((await post('ergebnis', { id: 'x', name: 'A' }))[0], 400); assert.equal((await post('ergebnis', { id: id('d'), name: 'fuck' }))[0], 422); assert.equal((await post('ergebnis', '{kaputt'))[0], 400);
  assert.equal((await post('liste', {}, { origin: 'https://boese.example' }))[0], 403); assert.equal((await post('ergebnis', 'x'.repeat(9000)))[0], 413);
  let zu = 0; for (let i = 0; i < 30; i++) if ((await post('ergebnis', { id: String(i).padStart(32, '0'), name: 'Neu', ergebnisse: [] }))[0] === 429) zu++; assert(zu > 5);
  await post('loeschen', { id: id('c') }); [s, r] = await post('liste', {}); assert.equal(r.runden[0].name, 'Vreni');
  assert.equal(await (await W.fetch(new Request('https://tschausepp.ch/index.html'), env)).text(), 'datei');
  console.log('Bestenliste ok');
}
