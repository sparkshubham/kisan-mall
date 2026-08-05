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

function preparePrintContainer(container: HTMLElement): () => void {
  const wrapper = container.closest('.print-only-container') as HTMLElement | null;
  if (!wrapper) return () => undefined;

  const previous = wrapper.getAttribute('style') ?? '';
  wrapper.style.cssText =
    'position:fixed;left:0;top:0;width:210mm;z-index:999999;pointer-events:none;opacity:1;visibility:visible;';

  return () => {
    if (previous) {
      wrapper.setAttribute('style', previous);
    } else {
      wrapper.removeAttribute('style');
    }
  };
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

  const restore = preparePrintContainer(container);

  try {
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
  } finally {
    restore();
  }
}
