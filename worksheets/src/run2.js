// 使い方: node run2.js [ja|en|zh|vi|ne|my|bn]   （省略で全部＋解答例）
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const css=fs.readFileSync(__dirname+'/ws2.css','utf8'), js=fs.readFileSync(__dirname+'/ws2.js','utf8');
const only=process.argv[2];
const QR=require('child_process').execSync(`python3 -c "import qrcode,io,base64;img=qrcode.make('https://shinu-easy.github.io/hajimete-nengajo/',border=1,box_size=8);b=io.BytesIO();img.save(b,format='PNG');print(base64.b64encode(b.getvalue()).decode())"`).toString().trim();
const APP=process.env.APP||path.resolve(__dirname,'../../index.html');
const app=fs.readFileSync(APP,'utf8');
const k=app.lastIndexOf('renderAll();\n})();');if(k<0)throw 'anchor';
fs.writeFileSync(__dirname+'/app-ws2.html',app.slice(0,k)+'renderAll();\n'+js+'\n})();'+app.slice(k+'renderAll();\n})();'.length));
const sets=[["","ja"],["en","en"],["zh","zh"],["vi","vi"],["ne","ne"],["my","my"],["bn","bn"]];
(async()=>{const b=await chromium.launch();fs.mkdirSync(__dirname+'/out',{recursive:true});
for(const [lg,tag] of sets){ for(const key of [false,true]){
  if(only && only!==tag) continue; if(key && lg) continue;
  const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.clock.setFixedTime(new Date('2026-12-06T10:00:00+09:00'));
  await p.addInitScript(([lg,key,qr])=>{window.__WS_LANG=lg;window.__WS_KEY=key;window.__WS_QR=qr;try{localStorage.clear()}catch(e){}},[lg,key,QR]);
  await p.goto('file://'+__dirname+'/app-ws2.html');await p.waitForTimeout(300);
  const bodyHTML=await p.evaluate(()=>document.body.innerHTML), bodyCls=await p.evaluate(()=>document.body.className);
  await p.setContent(`<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>${css}</style></head><body class="${bodyCls}">${bodyHTML}</body></html>`);
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
  fs.writeFileSync(`${__dirname}/out/ws-${tag}${key?'-key':''}.html`, await p.content());
  const name=`ws-${tag}${key?'-key':''}`;
  await p.pdf({path:`${__dirname}/out/${name}.pdf`,preferCSSPageSize:true,printBackground:true});
  // 各ページの中身が 277mm に おさまっているか（はみ出し量 px）
  const over=await p.evaluate(()=>[...document.querySelectorAll('.page')].map(pg=>{const r=pg.getBoundingClientRect();let m=0;pg.querySelectorAll('*').forEach(e=>{if(getComputedStyle(e).position==='absolute'&&e.closest('.ruler,.foot'))return;const b=e.getBoundingClientRect();if(b.height>0)m=Math.max(m,b.bottom-r.top);});return Math.round(m-1047);}));
  console.log(name,'overflow(px,>0=はみ出し)',over.join(','),'errs',errs);
  await p.close();
}}
await b.close();})();
