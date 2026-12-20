const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [f,n,h] of [['navidad',7,1350],['precio',7,1350],['reel',6,1920]]){
const p=await b.newPage({viewport:{width:1080,height:h},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/'+f+'.html');await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
for(let i=1;i<=n;i++){await p.locator('#s'+i).screenshot({path:`${f}-${i}.png`,type:'png'});}
await p.close();}
await b.close();})();
