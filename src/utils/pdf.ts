import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

async function waitForRender(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await new Promise((resolve) => setTimeout(resolve, 400));
}

/** Capture on-screen clone — off-screen tags clip text in html2canvas */
async function capturePage(page: HTMLElement): Promise<HTMLCanvasElement> {
  const clone = page.cloneNode(true) as HTMLElement;
  clone.style.position = 'fixed';
  clone.style.left = '0';
  clone.style.top = '0';
  clone.style.width = `${A4_WIDTH_PX}px`;
  clone.style.height = `${A4_HEIGHT_PX}px`;
  clone.style.zIndex = '2147483647';
  clone.style.background = '#ffffff';
  clone.style.overflow = 'visible';
  clone.style.boxSizing = 'border-box';

  document.body.appendChild(clone);
  await waitForRender();

  try {
    return await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: A4_WIDTH_PX,
      height: A4_HEIGHT_PX,
      scrollX: 0,
      scrollY: 0,
    });
  } finally {
    clone.remove();
  }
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
