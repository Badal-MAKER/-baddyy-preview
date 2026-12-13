import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile,mkdir,rm} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {execFileSync} from 'node:child_process';
const root=resolve('valmont-palace');
const server=createServer(async(req,res)=>{try{const name=decodeURIComponent(new URL(req.url,'http://local').pathname);const path=resolve(root,'.'+(name==='/'?'/index.html':name));if(!path.startsWith(root+'/'))throw Error('path');res.setHeader('content-type',extname(path)==='.jpg'?'image/jpeg':'text/html; charset=utf-8');res.end(await readFile(path));}catch{res.writeHead(404).end();}});
server.listen(0,'127.0.0.1');await once(server,'listening');const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'reduce',locale:'en-US'});await mkdir('valmont-palace/previews',{recursive:true});await page.goto('http://127.0.0.1:'+server.address().port+'/#/home');
 for(const locale of ['en','ru']){
  if(locale==='ru')await page.locator('#langBtn').click();await page.locator('#view-home.is-active').waitFor();
  await page.locator('[data-baddy-image="hero-image"]').evaluate(img=>img.decode());
  const png='valmont-palace/previews/home-'+locale+'.png',webp=png.replace('.png','.webp');await page.screenshot({path:png,animations:'disabled'});
  execFileSync('python',['-c','from PIL import Image;import sys;im=Image.open(sys.argv[1]);assert im.size==(1440,900);im.save(sys.argv[2],"WEBP",quality=85,method=6);im.convert("RGB").resize((720,450),Image.LANCZOS).save(sys.argv[3],"WEBP",quality=80,method=6)',png,webp,webp.replace('/home-','/card-')]);await rm(png);console.log('VALMONT preview',webp);
 }
}finally{await browser.close();server.close();}
