const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1400},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/slides.html');await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
for(let i=1;i<=8;i++){await p.locator('#s'+i).screenshot({path:`slide-${i}.png`});}
await b.close();})();
