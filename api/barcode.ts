import api from './client';

export const sendBarcodeApi = async (value: string) => {
  const res = await api.post('/barcode/scan', { value });
  return res.data;
};