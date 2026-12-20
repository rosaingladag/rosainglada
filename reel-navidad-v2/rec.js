const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/reel.html');await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
const fps=24,dur=21.5;for(let i=0;i<Math.round(fps*dur);i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:`frames/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:90});}
await b.close();})();
