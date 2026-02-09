const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    const htmlPath = 'file://' + path.resolve('/vercel/sandbox/CV_Santiago_Garcia_Araque_Logistics.html');
    await page.goto(htmlPath, { waitUntil: 'networkidle0' });
    
    await page.pdf({
        path: '/vercel/sandbox/CV_Santiago_Garcia_Araque_Logistics.pdf',
        format: 'A4',
        printBackground: true,
        margin: {
            top: '1.5cm',
            right: '1.5cm',
            bottom: '1.5cm',
            left: '1.5cm'
        }
    });
    
    await browser.close();
    console.log('PDF generated successfully at: CV_Santiago_Garcia_Araque_Logistics.pdf');
})();
