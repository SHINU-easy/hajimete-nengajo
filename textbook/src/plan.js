const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.setContent(fs.readFileSync(__dirname+'/plan-2027.html','utf8'));await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:__dirname+'/out/lesson-plan.pdf',preferCSSPageSize:true,printBackground:true});await b.close();})();
