import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

async function waitForRender(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await new Promise((resolve) => setTimeout(resolve, 300));
}

async function capturePage(page: HTMLElement): Promise<HTMLCanvasElement> {
  return html2canvas(page, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: page.offsetWidth || 794,
    height: page.offsetHeight || 1123,
  });
}

export async function exportToPdf(
  container: HTMLElement,
  filename = 'product-tags.pdf',
  onProgress?: (current: number, total: number) => void,
): Promise<void> {
  const pages = container.querySelectorAll<HTMLElement>('[data-print-page]');

  if (pages.length === 0) {
    throw new Error('No pages to export. Upload an Excel file first.');
  }

  await waitForRender();

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  for (let i = 0; i < pages.length; i++) {
    onProgress?.(i + 1, pages.length);

    const canvas = await capturePage(pages[i]);
    const imgData = canvas.toDataURL('image/png', 1.0);

    if (i > 0) {
      pdf.addPage();
    }

    pdf.addImage(imgData, 'PNG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM);
  }

  pdf.save(filename);
}
