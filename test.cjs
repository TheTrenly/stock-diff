const {readFileSync}=require('node:fs');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const core=readFileSync(__dirname+'/index.html','utf8').split('<script id="core">')[1].split('</script>')[0];
const {parse,inventory,compare,csv}=Function(core+';return {parse,inventory,compare,csv}')();
const load=s=>inventory(parse('SKU;Qty\n'+s),0,1);
test('BOM, CRLF and quoted delimiters',()=>assert.deepEqual(parse('\uFEFFSKU,Qty\r\n"A,B",2'),[['SKU','Qty'],['A,B','2']]));
test('tabs',()=>assert.equal(parse('qty\tsku\n3\t004')[1][1],'004'));
test('quotes and embedded lines',()=>assert.equal(load('"A""B\nC";3').get('A"B\nC'),3n));
test('duplicate SKU and leading zero',()=>assert.deepEqual([...load('01;2\n01;4\n1;1')],[['01',6n],['1',1n]]));
test('exact arithmetic',()=>assert.equal(load('a;9007199254740993\na;-1').get('a'),9007199254740992n));
test('missing zero stays distinct',()=>assert.equal(compare(load('a;0'),load('b;1'))[0][4],'Только в учёте'));
test('signed delta',()=>assert.deepEqual(compare(load('a;4\nb;3'),load('a;1\nb;5')).map(r=>r[3]),[-3n,2n]));
test('formula guard',()=>assert.ok(csv(compare(load('=1;4'),new Map())).includes('"\'=1"')));
for(const bad of [';3','a;','a;1.4','b;2;3','"a;2','a;1e3'])test('reject '+bad,()=>assert.throws(()=>load(bad)));
const {xlsx,checksum}=Function(core+';return {xlsx,checksum}')();
test('ZIP CRC-32 reference',()=>assert.equal(checksum(new TextEncoder().encode('123456789')),0xcbf43926));
test('Excel stores SKU as text and quantities as numbers',async()=>{
 const buf=await xlsx([['SKU','Counted'],['0012',3n],['=A1&<B>',-1n]]).arrayBuffer();
 const text=new TextDecoder().decode(buf);
 assert.equal(text.slice(0,2),'PK');
 assert.ok(text.includes('>0012</t>'));
 assert.ok(text.includes('=A1&amp;&lt;B&gt;'));
 assert.ok(text.includes('<v>-1</v>'));
 assert.ok(!text.includes('<f>'));
});
test('localized headers',()=>assert.ok(csv([],['SKU','По факту']).startsWith('\uFEFFSKU;По факту')));
test('13000 SKUs with offsetting discrepancies',()=>{
 const rows=Array.from({length:13000},(_,i)=>String(i).padStart(6,'0')+';1');
 const report=compare(load(rows.join('\n')),load([...rows.slice(1),'000002;1'].join('\n')));
 assert.equal(report.length,13000);
 assert.deepEqual(report.filter(row=>row[3]).map(row=>row[3]),[-1n,1n]);
});
test('English on first visit, explicit language preference on return',()=>{
 const html=readFileSync(__dirname+'/index.html','utf8');
 assert.match(html,/<html lang="en">/);
 const init=html.split('<script>')[1].split('const paths=')[0];
 const title=Function('localStorage',init+";return t('title')");
 assert.equal(title({getItem:()=>null}),'Inventory reconciliation');
 assert.equal(title({getItem:key=>key==='sd:en'?'false':null}),'Сверка остатков');
 assert.equal(title({getItem:()=>{throw Error('disabled')}}),'Inventory reconciliation');
});
const {priceMap,costs,decimal,validEAN,decodeLine,pdfDocument}=Function('t',core+';return {priceMap,costs,decimal,validEAN,decodeLine,pdfDocument}')(key=>key);
test('price calculations use integer hundredths and preserve zero',()=>{
 const p=priceMap(parse('SKU;price\na;0,10\nb;1.20\nc;0'),0,1);
 const r=compare(load('a;4\nb;1\nc;3\nd;2'),load('a;1\nb;2'));
 assert.deepEqual(costs(r,p),{loss:30n,gain:120n,net:90n,missing:1});
 assert.equal(decimal(-1n),'-0.01');
});
test('reject conflicting and ambiguous unit costs',()=>{
 for(const v of ['a;1\na;2','a;1,000','a;-1','a;USD'])assert.throws(()=>priceMap(parse('SKU;price\n'+v),0,1));
});
test('EAN check digit rejects a changed digit',()=>{
 assert.ok(validEAN('4006381333931'));assert.ok(!validEAN('4006381333932'));
 assert.equal(decodeLine(Array(400).fill(100)),'');
});
for(const [sku,pattern] of [
 ['4006381333931','10100011010100111010111101111010001001011001101010100001010000101000010111010010000101100110101'],
 ['96385074','1010001011010111101111010110111010101001110111001010001001011100101']
]){
 test('read '+sku+' in both directions',()=>{
  const gray=[...('0000000000'+pattern+'0000000000')].flatMap(b=>Array(4).fill(b==='1'?20:230));
  assert.equal(decodeLine(gray),sku);assert.equal(decodeLine(gray.reverse()),sku);
 });
}
test('multipage PDF cross-reference points at each object',async()=>{
 const data=await pdfDocument([new Uint8Array([0,5]),new Uint8Array([6])]).text();
 const start=Number(data.split('startxref\n')[1].split('\n')[0]);
 assert.match(data,/\/Count 2 /);
 assert.equal(data.slice(start,start+4),'xref');
 const entries=data.slice(start).split('\n').slice(3,11);
 entries.forEach((v,i)=>assert.ok(data.slice(Number(v.slice(0,10))).startsWith((i+1)+' 0 obj')));
});
test('published sample files reproduce the dashboard',()=>{
 const file=name=>parse(readFileSync(__dirname+'/examples/'+name+'.csv','utf8'));
 const rows=file('priced');
 const report=compare(inventory(rows,0,1),inventory(file('actual'),1,0));
 assert.equal(report.length,5);
 assert.equal(report.filter(r=>r[3]!==0n).length,4);
 assert.deepEqual(costs(report,priceMap(rows,0,2)),{loss:4590n,gain:4800n,net:210n,missing:0});
});
