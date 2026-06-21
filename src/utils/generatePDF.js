import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a high-quality A4 PDF from a DOM element.
 * @param {string} elementId - The ID of the HTML element to render as PDF.
 * @param {string} filename - The output file name.
 */
export const generatePDF = async (elementId, filename = 'resume.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with ID "${elementId}" not found.`);
    return;
  }

  try {
    // Wait for custom fonts to load fully to prevent text shifts
    if (document.fonts) {
      await document.fonts.ready;
    }

    // Wait for images to load if any
    const images = element.getElementsByTagName('img');
    const imagePromises = Array.from(images).map(img => {
      if (img.complete) return Promise.resolve();
      return new Promise(resolve => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    });
    await Promise.all(imagePromises);

    // Clone element to prevent scale transform alignment bugs
    const clone = element.cloneNode(true);
    clone.id = 'pdf-clone-container';
    
    // Position it offscreen without scale transforms
    clone.style.position = 'fixed';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.transform = 'none';
    clone.style.transformOrigin = 'top left';
    clone.style.width = '210mm';
    clone.style.minHeight = '297mm';
    clone.style.margin = '0';
    clone.style.padding = '0';
    clone.style.boxShadow = 'none'; // Remove visual shadow effects from output PDF
    clone.style.opacity = '1';
    clone.style.visibility = 'visible';

    document.body.appendChild(clone);

    // Create the canvas from the unscaled clone
    const canvas = await html2canvas(clone, {
      scale: 3.0, // High quality print-ready resolution (300 DPI equivalent)
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: clone.offsetWidth,
      windowHeight: clone.offsetHeight
    });

    // Clean up clone immediately
    document.body.removeChild(clone);

    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pageHeight;

    // Add subsequent pages if it spans multiple A4 sheets
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};
