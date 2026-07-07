const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  try {
    await page.goto('http://127.0.0.1:3000', { waitUntil: 'domcontentloaded', timeout: 5000 });
    
    const bodyHtml = await page.evaluate(async () => {
      await new Promise(r => setTimeout(r, 500));
      return document.body.outerHTML;
    });
    
    console.log('BODY HTML LENGTH:', bodyHtml.length);
    console.log('BODY HTML:', bodyHtml.substring(0, 500));
  } catch (e) {
    console.log('GOTO ERROR:', e.message);
  }
  
  await browser.close();
})();
