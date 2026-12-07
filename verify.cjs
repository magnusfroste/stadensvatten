/* verify.cjs – kontrollerar Stadens vattens faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: det rätta svaret först i varje rad */
const FACIT = [
  ['Från ett vattenverk som renar vatten från en sjö eller från marken', 'Direkt från havet utan att renas', 'Från avloppsröret i källaren'],
  ['Det håller trycket så att vattnet når upp i husen', 'Det värmer vattnet på vintern', 'Det samlar upp regnvatten till alla gator'],
  ['Genom avloppsröret till ett reningsverk', 'Rakt ut i närmaste sjö utan rening', 'Tillbaka upp i vattentornet'],
  ['Tar bort smuts och bakterier innan vattnet släpps ut', 'Färgar vattnet blått så att man ser att det är rent', 'Kokar allt vatten till dricksvatten igen'],
  ['Det kan täppa igen rören och störa reningen', 'Det gör vattnet för varmt', 'Det gör att toaletten spolar långsammare för alltid'],
  ['Glasket smälts och blir nytt glas', 'Den läggs på tipp och blir jord efter ett år', 'Den blir mat till djuren på bondgården'],
  ['Det rötas och blir biogas och näring till åkern', 'Det läggs i en sjö för att bli fiskmat', 'Det eldas upp utan att någon använder energin'],
  ['Papperet blir nytt papper, och då behöver färre träd fällas', 'Papper måste ligga i frysen för att inte mögla', 'Papper får bara slängas på soptippen'],
  ['På en miljöstation eller i butikens farliga avfall', 'I soppåsen tillsammans med matresterna', 'I toaletten så att de spolas bort'],
  ['Att materialet används igen till nya saker', 'Att man gräver ner soporna så att de försvinner', 'Att man köper nya saker i stället för gamla'],
  ['Man hämtade vatten i en brunn eller i ett vattendrag', 'Man köpte vatten på flaska i affären', 'Man tog vatten ur kylskåpet'],
  ['Ett utedass som tömdes med jämna mellanrum', 'En tunna som man spolade i toaletten med', 'Ingenting – man gick alltid ut i skogen'],
  ['Smutsigt vatten spred sjukdomar, och rören räddade liv', 'Man ville att gatorna skulle se finare ut på vykort', 'Vattnet behövdes för att driva bilarna'],
  ['Man grävde ner dem eller brände dem på en öppen tipp', 'Man skickade dem till rymden', 'Man komposterade allt i källaren'],
  ['Vi är fler människor som gör mer avfall, och vi vet att materialet tar slut', 'Därför att sopor har blivit dyra att titta på', 'Därför att återvinning gör att man aldrig behöver handla']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    if (!FACIT[i]) { fel.push(`uppgift ${i + 1}: saknar facit`); return; }
    if (u.svar[u.ratt] !== FACIT[i][0]) fel.push(`uppgift ${i + 1}: rätt svar är inte facits första (${FACIT[i][0]})`);
    if (!u.svar.includes(FACIT[i][0])) fel.push(`uppgift ${i + 1}: facits svar finns inte bland korten`);
    if (FACIT[i].length !== u.svar.length) fel.push(`uppgift ${i + 1}: facit och korten har olika många rader`);
    const ratt = u.svar[u.ratt];
    const q = u.q.toLowerCase();
    if (q.includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.bra + ' ' + u.fel2 + ' ' + u.svar.join(' ')).join(' ');
if (!/vattenverk/i.test(text)) fel.push('vattenverket saknas');
if (!/vattentorn/i.test(text) || !/tryck/i.test(text)) fel.push('vattentornets tryck saknas');
if (!/reningsverk/i.test(text) || !/bakterier/i.test(text)) fel.push('reningsverket och bakterierna saknas');
if (!/smälts/i.test(text) || !/glas/i.test(text)) fel.push('att glas smälts saknas');
if (!/rötas/i.test(text) || !/biogas/i.test(text)) fel.push('rötning till biogas saknas');
if (!/nytt papper/i.test(text)) fel.push('att papper blir nytt papper saknas');
if (!/miljöstation/i.test(text)) fel.push('miljöstationen för farligt avfall saknas');
if (!/utedass/i.test(text)) fel.push('utedasset saknas');
if (!/brunn/i.test(text)) fel.push('brunnen saknas');
if (!/sjukdomar/i.test(text)) fel.push('att smutsigt vatten spred sjukdomar saknas');
if (!/tipp/i.test(text)) fel.push('soptippen saknas');
/* kemiskt: glas kan smältas om utan kvalitetsförlust, biogas är metanrik, papper återvinns till nytt papper */
if (!/utan att glaset blir sämre/.test(text)) fel.push('att glas kan smältas om utan kvalitetsförlust saknas');

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Några tekniska system och hur de påverkar människa och miljö, till exempel vatten- och avloppssystem och system för återvinning. Hur systemen har förändrats över tid och några orsaker till detta.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('TK.4-6.1.1')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
