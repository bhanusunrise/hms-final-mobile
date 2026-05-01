import { useState } from 'react';
import { sendBarcodeApi } from '../api/barcode';

export function useSendBarcode() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendBarcode = async (value: string) => {
    try {
      setLoading(true);
      setError(null);

      const res = await sendBarcodeApi(value);

      return res;
    } catch (err: any) {
      setError(
        err?.response?.data?.message || 'Failed to send barcode'
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    sendBarcode,
    loading,
    error,
  };
}