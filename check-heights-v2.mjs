import { createRequire } from 'module';
const require = createRequire('C:/Users/judem/Documents/2026/dev3/orgapp/organizerappcsr/package.json');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1697 } });
  await page.goto('file:///C:/Users/judem/Documents/2026/JobApps/CV/jude-mulisya-cv-v2.html');
  const sheet = await page.$eval('.sheet', el => {
    const r = el.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: r.height };
  });
  const rightCard = await page.$eval('.col-right .neo-card', el => {
    const r = el.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: r.height };
  });
  const footer = await page.$eval('.bottom-strip', el => {
    const r = el.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: r.height };
  });
  const langCard = await page.$eval('.neo-card:has(.card-head.peach)', el => {
    const r = el.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: r.height };
  });
  console.log(JSON.stringify({ 
    sheetHeight: sheet.height,
    rightCardBottom: rightCard.bottom,
    langCardBottom: langCard.bottom,
    footerTop: footer.top,
    rightGapAboveFooter: footer.top - rightCard.bottom,
    leftGapAboveFooter: footer.top - langCard.bottom
  }, null, 2));
  await browser.close();
})();
