// 印刷時（printメディア・幅718px）の各ページの高さを測る。使い方：node measure.js ws-ja ws-en …（0より大きい＝はみ出しのおそれ）
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const t of process.argv.slice(2)){
 const p=await b.newPage({viewport:{width:718,height:1000}});
 await p.goto('file://'+__dirname+"/out/"+t+".html"'); await p.emulateMedia({media:'print'}); await p.evaluate(()=>document.fonts.ready);
 const r=await p.evaluate(()=>[...document.querySelectorAll('.page')].map(pg=>{const top=pg.getBoundingClientRect().top;let m=0;pg.querySelectorAll('*').forEach(e=>{const bt=e.getBoundingClientRect().bottom-top;if(bt>m)m=bt});return Math.round(m-1047)}).join(','));
 console.log(t,r); await p.close();}
await b.close();})();
