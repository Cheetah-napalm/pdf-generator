// app.js
const express = require('express');
const PDFDocument = require('pdfkit');
const fs = require('fs');

const app = express();
const port = 3000;

app.use(express.json());

app.post('/generate-document', (req, res) => {
  // Get data from the request body
  const { title, content } = req.body;

  // Create a new PDF document
  const doc = new PDFDocument();

  // Set response headers
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${title}.pdf`);

  // Pipe the PDF to the response
  doc.pipe(res);

  // Add content to the PDF
  doc.fontSize(18).text(title, { align: 'center' });
  doc.fontSize(12).text(content);

  // Finalize the PDF and end the response
  doc.end();
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});