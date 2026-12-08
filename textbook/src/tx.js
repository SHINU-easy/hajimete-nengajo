// 授業用テキスト（アプリ「はじめての年賀状」準拠）を、アプリの各タブの内容からPDFにする
// 使い方: node tx.js [ja|en|zh|vi|ne|my|bn]（省略で全部）  APP=アプリのindex.html
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const APP=process.env.APP||path.resolve(__dirname,'../../index.html');
const only=process.argv[2];
const app=fs.readFileSync(APP,'utf8');
const k=app.lastIndexOf('renderAll();\n})();');if(k<0)throw 'anchor';
const inj=`renderAll();
if(window.__TX){ state.langs = window.__TX_LANGS; state.furi = true; state.big = false; state.card = clone(SAMPLE_CARD); state.addr = clone(SAMPLE_ADDR); state.quiz = {}; state.quizW = {}; state.practice = {}; renderAll();
  window.__TXQ = {j: QUIZ.filter(Boolean).map(q=>({q:q.q.ja,a:typeof q.o[q.a]==="string"?q.o[q.a]:q.o[q.a].ja,e:q.e})), w: QUIZ_W.map(q=>({q:q.q.ja,a:typeof q.o[q.a]==="string"?q.o[q.a]:q.o[q.a].ja,e:q.e}))};
  window.__TXrb = rb; window.__TXesc = esc; window.__TXY = cardYear(); window.__TXshow = showTab; }
})();`;
fs.writeFileSync(__dirname+'/app-tx.html',app.slice(0,k)+inj+app.slice(k+'renderAll();\n})();'.length));
const css0=app.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/@media print\{[\s\S]*?\n\}/,'');
const extra=fs.readFileSync(__dirname+'/tx.css','utf8');
const LN={ja:"日本語のみ",en:"日本語＋英語",zh:"日本語＋中国語",vi:"日本語＋ベトナム語",ne:"日本語＋ネパール語",my:"日本語＋ミャンマー語",bn:"日本語＋ベンガル語"};
const NOTE={
  write:"{紙|かみ}で {使|つか}うとき：ことばを えらんで、ワークシートや はがきに {書|か}きます（アプリでは、えらぶと {見本|みほん}の はがきに すぐ {出|で}ます）。",
  address:"{紙|かみ}で {使|つか}うとき：{見本|みほん}の はがきを {見|み}ながら、ワークシートの ⑤・⑧・⑨で れんしゅうします。",
  mochu:"{紙|かみ}で {使|つか}うとき：{見本|みほん}を {見|み}ながら {書|か}きます。",
  quiz:"こたえは さいごの ページに あります。",
  practice:"{書|か}きこむ ところは、ノートや べつの {紙|かみ}に {書|か}いて ください。",
  post:"リンクは アプリから ひらけます（このテキストの URL）。"
};
const CH=[["learn","知る","年賀状と お正月の ことを 知ろう"],["words","ことば","年賀状の ことば（賀詞）"],["parts","かたち","年賀状の かたち（4つの 部分）"],["write","書く","年賀状を 書こう"],["address","あてな","あてな（はがきの おもて）と 住所の 書き方"],["mochu","喪中","喪中はがき"],["quiz","クイズ","クイズ"],["practice","れんしゅう","れんしゅう（発展の 学習活動）"],["post","郵便局","郵便局の 体験授業"],["teacher","先生へ","先生へ：授業での 使い方"]];
// 先生用の「年の設定」以降など、PDFで不要な部分は tx.css で隠す
(async()=>{const b=await chromium.launch();
const qr=execSync(`python3 -c "import qrcode,io,base64;img=qrcode.make('https://shinu-easy.github.io/hajimete-nengajo/',border=1,box_size=8);bio=io.BytesIO();img.save(bio,format='PNG');print(base64.b64encode(bio.getvalue()).decode())"`).toString().trim();
for(const lg of ["ja","en","zh","vi","ne","my","bn"]){
  if(only && only!==lg) continue;
  const p=await b.newPage({viewport:{width:900,height:1200}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.clock.setFixedTime(new Date('2026-12-07T10:00:00+09:00'));
  await p.addInitScript(l=>{window.__TX=true;window.__TX_LANGS=l==="ja"?[]:[l];try{localStorage.clear()}catch(e){}},lg);
  await p.goto('file://'+__dirname+'/app-tx.html');await p.waitForTimeout(500);
  const parts=[];
  for(const [id] of CH){ await p.evaluate(i=>window.__TXshow(i),id); await p.waitForTimeout(250);
    parts.push(await p.evaluate(i=>{const el=document.getElementById('p-'+i).cloneNode(true);
      el.querySelectorAll('button,input[type=checkbox],input[type=radio],select,.score,.btnrow,.say,[data-say],.voice-row,.frame-opt').forEach(x=>{ if(x.matches('.opt')) return; x.remove();});
      el.querySelectorAll('input[type=text],textarea').forEach(x=>{const d=document.createElement('div');d.className='wline';d.textContent='';x.replaceWith(d);});
      const vt=el.querySelector('#voiceTable'); if(vt){const c=vt.closest('.card'); (c||vt).remove();}
      el.querySelectorAll('.missing,.miss-banner').forEach(x=>x.remove());
      el.removeAttribute('hidden');return el.outerHTML;},id)); }
  const Q=await p.evaluate(()=>window.__TXQ), Y=await p.evaluate(()=>window.__TXY);
  const rb=s=>s.replace(/\{([^|{}]+)\|([^{}]*)\}/g,(m,a,r)=>r?`<ruby>${a}<rt>${r}</rt></ruby>`:a);
  const trq=e=>lg!=="ja"&&e&&e[lg]?`<span class="trq" lang="${lg}">${e[lg].replace(/</g,'&lt;')}</span>`:"";
  const ansKey=`<section class="chap ans"><h2 class="ch">クイズの こたえ</h2>${[["年賀状クイズ",Q.j],["せかいの 干支と お正月 クイズ",Q.w]].map(([t,arr])=>`<h3>${rb(t)}</h3><ol>${arr.map(q=>`<li><b>${rb(q.a)}</b>　${rb(q.e.ja)}${trq(q.e)}</li>`).join("")}</ol>`).join("")}</section>`;
  const cover=`<section class="cover"><div class="seal">年賀</div><h1>はじめての年賀状</h1><p class="sub">授業用テキスト（アプリ「はじめての年賀状」準拠）</p><p class="lv">${LN[lg]}　／　${Y}年用</p>
   <div class="qr"><img src="data:image/png;base64,${qr}" alt=""><p>アプリ（音声つき）<br>https://shinu-easy.github.io/hajimete-nengajo/</p></div>
   <div class="toc"><h2>もくじ</h2><ol>${CH.map(([id,t,d],i)=>`<li><b>${i+1}</b> ${rb(d)}</li>`).join("")}<li><b>${CH.length+1}</b> クイズの こたえ</li></ol></div>
   <p class="note">ワークシート（PDF）：https://github.com/SHINU-easy/hajimete-nengajo/tree/main/worksheets<br>このテキストは、アプリの内容を そのまま 紙に したものです。アプリが なくても 授業が できます。音声は アプリで 聞けます。訳（ベトナム語・ネパール語・ミャンマー語・ベンガル語）は試訳です。</p>
   <p class="cr">© 上野振宇　学校教育・自身の学習での利用は自由／商用利用は作者へ一報ください。</p></section>`;
  const body=cover+CH.map(([id,t,d],i)=>`<section class="chap"><h2 class="ch"><span class="no">${i+1}</span>${rb(d)}</h2>${NOTE[id]?`<p class="papernote">${rb(NOTE[id])}</p>`:""}${parts[i]}</section>`).join("")+ansKey;
  const html=`<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>${css0}\n${extra}</style></head><body class="tx ${lg!=="ja"?"multi1":""}">${body}</body></html>`;
  await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
  fs.mkdirSync(__dirname+'/out',{recursive:true});fs.writeFileSync(`${__dirname}/out/tx-${lg}.html`,html);
  await p.pdf({path:`${__dirname}/out/tx-${lg}.pdf`,preferCSSPageSize:true,printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:`<div style="font-size:7pt;width:100%;text-align:center;color:#888">はじめての年賀状 授業用テキスト（${LN[lg]}）　<span class="pageNumber"></span> / <span class="totalPages"></span></div>`,margin:{top:'12mm',bottom:'14mm',left:'12mm',right:'12mm'}});
  console.log(lg, execSync(`pdfinfo ${__dirname}/out/tx-${lg}.pdf | grep Pages`).toString().trim(), errs);
  await p.close();}
await b.close();})();
