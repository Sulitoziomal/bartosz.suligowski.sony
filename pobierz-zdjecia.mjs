import { readFile, writeFile, mkdir } from 'node:fs/promises';
const plik = 'src/main.jsx';
let kod = await readFile(plik, 'utf8');
await mkdir('public/images', { recursive: true });
const adresy = [...new Set(kod.match(/https:\/\/f00\.esfr\.pl\/[^"\s]+/g) || [])];
let sukces = 0;
for (const [i, adres] of adresy.entries()) {
  try {
    const r = await fetch(adres, { signal: AbortSignal.timeout(10000) });
    if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error('Brak obrazu');
    const nazwa = `produkt-${i+1}.webp`;
    await writeFile('public/images/' + nazwa, Buffer.from(await r.arrayBuffer()));
    kod = kod.replaceAll(adres, '/images/' + nazwa);
    sukces++;
    console.log('OK:', nazwa);
  } catch { console.log('Nie udało się:', adres); }
}
if (sukces && process.argv.includes('--tylko-lokalne')) {
  kod = kod.split('\n').filter(linia => !linia.includes('https://f00.esfr.pl/')).join('\n');
}
await writeFile(plik, kod);
console.log('Pobrano:', sukces, '/', adresy.length);
