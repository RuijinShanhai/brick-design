// Run only against the built site on an ephemeral loopback HTTP server.
// Usage: node scripts/browser.mjs <playwright-core/index.mjs> <chromium executable>
import {createServer} from 'node:http';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=await import(pathToFileURL(resolve(process.argv[2])).href);
const root=resolve('dist/site');
const server=createServer(async(req,res)=>{
  try {
    const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(path!==root&&!path.startsWith(root+'/')) {res.writeHead(403).end();return;}
    const file=path===root?resolve(root,'index.html'):path;
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css'})[extname(file)]??'application/octet-stream'}).end(body);
  } catch {res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}/`;
let browser;
const results=[];
try {
  browser=await chromium.launch({executablePath:resolve(process.argv[3]),headless:true});
  await mkdir('artifacts/browser',{recursive:true});
  for(const viewport of [{width:1280,height:900},{width:390,height:844}]) {
    const page=await browser.newPage({viewport});
    const errors=[];page.on('pageerror',e=>errors.push(String(e)));
    const response=await page.goto(url);
    assert.equal(response.status(),200);
    await page.getByRole('heading',{name:'Button',exact:true}).waitFor();
    await page.getByRole('button',{name:'点击体验 · 0'}).click();
    assert.equal(await page.getByLabel('点击次数').textContent(),'已点击 1 次');
    await page.getByLabel('演示文本').fill('Browser Brick');
    assert.equal(await page.getByLabel('输入回显').textContent(),'Browser Brick');
    await page.getByRole('combobox').click();
    await page.locator('.brick-select-dropdown').getByText('Input',{exact:true}).click();
    assert.equal(await page.getByLabel('选择结果').textContent(),'当前选择：input');
    await page.locator('.brick-select').hover();
    await page.locator('.brick-select-clear').click();
    assert.equal(await page.getByLabel('选择结果').textContent(),'当前选择：已清空');
    await page.getByRole('button',{name:'打开对话框'}).click();
    await page.getByRole('dialog').waitFor({state:'visible'});
    assert.equal(await page.locator('.brick-modal-render').count(),0);
    assert.equal(await page.locator('.brick-modal .brickicon').count()>0,true);
    assert.equal(await page.locator('.ant-modal,.ant-select-dropdown').count(),0);
    await page.screenshot({path:`artifacts/browser/modal-${viewport.width}.png`,fullPage:true});
    await page.getByRole('button',{name:'知道了'}).click();
    await page.getByRole('dialog').waitFor({state:'hidden'});
    await page.getByRole('button',{name:'打开对话框'}).focus();
    assert.equal(await page.getByRole('button',{name:'打开对话框'}).evaluate(e=>e===document.activeElement),true);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    await page.screenshot({path:`artifacts/browser/site-${viewport.width}.png`,fullPage:true});
    assert.deepEqual(errors,[]);
    results.push({viewport,http:response.status(),interactions:'button/input/select choice and clear/modal open and close',horizontalOverflow:false,pageErrors:errors});
    await page.close();
  }
  await writeFile('artifacts/browser/result.json',JSON.stringify({browser:browser.version(),results},null,2));
  console.log(JSON.stringify({browser:browser.version(),results},null,2));
} finally {await browser?.close();await new Promise(r=>server.close(r));}
