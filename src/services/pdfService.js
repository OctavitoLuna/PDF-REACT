import { saveAs } from 'file-saver';
import { PDFDocument } from 'pdf-lib';

export const rotatePage = (pdfData, pageIndex) => {
  // Usa la librería pdf-lib para rotar la página
};

export const deletePage = (pdfData, pageIndex) => {
  // Eliminar la página
};

export const splitPdf = (pdfData, ranges) => {
  // Usar pdf-lib para dividir el PDF basado en los rangos
  const newPdf = new PDFDocument();
  // Añadir las páginas del rango y generar el nuevo archivo PDF
  saveAs(newPdf, 'new-pdf.pdf');
};
