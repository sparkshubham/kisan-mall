import { useCallback, useEffect, useRef, useState } from 'react';

export function usePrint() {
  const printRef = useRef<HTMLDivElement>(null);
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    const onAfterPrint = () => setPrinting(false);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const print = useCallback(async () => {
    const container = printRef.current;
    const pages = container?.querySelectorAll('[data-print-page]');

    if (!container || !pages?.length) {
      alert('No tags to print. Please upload an Excel file and wait for the preview to load.');
      return;
    }

    setPrinting(true);

    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await new Promise((resolve) => setTimeout(resolve, 400));

    window.print();
  }, []);

  return { printRef, print, printing };
}
