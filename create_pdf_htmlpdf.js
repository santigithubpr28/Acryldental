const htmlPdf = require('html-pdf-node');
const fs = require('fs');

const htmlContent = fs.readFileSync('/vercel/sandbox/CV_Santiago_Garcia_Araque_Logistics.html', 'utf8');

let options = { 
    format: 'A4',
    margin: {
        top: '1.5cm',
        right: '1.5cm',
        bottom: '1.5cm',
        left: '1.5cm'
    }
};

let file = { content: htmlContent };

htmlPdf.generatePdf(file, options).then(pdfBuffer => {
    fs.writeFileSync('/vercel/sandbox/CV_Santiago_Garcia_Araque_Logistics.pdf', pdfBuffer);
    console.log('PDF generated successfully: CV_Santiago_Garcia_Araque_Logistics.pdf');
}).catch(err => {
    console.error('Error generating PDF:', err);
});
