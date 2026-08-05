import { useCallback, useState } from 'react';
import { parseExcelFile } from '../utils/excel';
import type { Product } from '../types/Product';

export function useExcel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);

  const processFile = useCallback(async (file: File) => {
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

    if (!validExtensions.includes(ext)) {
      setError('Please upload a .xlsx, .xls, or .csv file.');
      return;
    }

    setLoading(true);
    setError(null);
    setWarning(null);

    try {
      const result = await parseExcelFile(file);

      if (result.error && result.products.length === 0) {
        setProducts([]);
        setError(result.error);
        setFileName(null);
        return;
      }

      setProducts(result.products);
      setFileName(file.name);
      setWarning(result.error ?? null);
    } catch {
      setProducts([]);
      setError('Failed to read the file. Please check the format and try again.');
      setFileName(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearProducts = useCallback(() => {
    setProducts([]);
    setError(null);
    setWarning(null);
    setFileName(null);
  }, []);

  return {
    products,
    error,
    warning,
    fileName,
    loading,
    processFile,
    clearProducts,
  };
}
