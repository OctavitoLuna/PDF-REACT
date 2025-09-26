import React, { useState } from 'react';
import { Document, Page } from 'react-pdf';

function PdfViewer({ pdfFile, pageIndex, setPageIndex }) {
  return (
    <div>
      <Document file={pdfFile}>
        <Page pageNumber={pageIndex + 1} />
      </Document>
      <button onClick={() => setPageIndex(pageIndex - 1)} disabled={pageIndex <= 0}>Anterior</button>
      <button onClick={() => setPageIndex(pageIndex + 1)} disabled={pageIndex >= pdfFile.numPages - 1}>Siguiente</button>
    </div>
  );
}

export default PdfViewer;
