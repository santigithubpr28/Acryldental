const fs = require('fs');
const { marked } = require('marked');

const mdContent = fs.readFileSync('/vercel/sandbox/CV_Santiago_Garcia_Araque_Logistics.md', 'utf8');

const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Santiago García Araque - CV</title>
    <style>
        @page {
            size: A4;
            margin: 1.5cm;
        }
        
        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 210mm;
            margin: 0 auto;
            padding: 20px;
            font-size: 10pt;
        }
        
        h1 {
            color: #1a472a;
            font-size: 24pt;
            margin-bottom: 5px;
            border-bottom: 3px solid #2c5f2d;
            padding-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        h2 {
            color: #1a472a;
            font-size: 14pt;
            margin-top: 20px;
            margin-bottom: 10px;
            border-bottom: 2px solid #97be5a;
            padding-bottom: 5px;
            text-transform: uppercase;
        }
        
        h3 {
            color: #2c5f2d;
            font-size: 11pt;
            margin-top: 15px;
            margin-bottom: 5px;
        }
        
        p {
            margin: 8px 0;
            text-align: justify;
        }
        
        ul {
            margin: 5px 0;
            padding-left: 20px;
        }
        
        li {
            margin: 5px 0;
        }
        
        strong {
            color: #1a472a;
        }
        
        hr {
            border: none;
            border-top: 1px solid #ccc;
            margin: 15px 0;
        }
        
        a {
            color: #2c5f2d;
            text-decoration: none;
        }
        
        em {
            color: #555;
            font-style: italic;
        }
        
        .contact-info {
            background-color: #f5f5f5;
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 15px;
        }
        
        .section {
            page-break-inside: avoid;
        }
        
        @media print {
            body {
                padding: 0;
            }
        }
    </style>
</head>
<body>
    ${marked.parse(mdContent)}
</body>
</html>
`;

fs.writeFileSync('/vercel/sandbox/CV_Santiago_Garcia_Araque_Logistics.html', htmlTemplate);
console.log('HTML file generated successfully');
