import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSendBarcode } from '../hooks/useSendBarcode';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);

  const [barcodeData, setBarcodeData] = useState<string | null>(null);

  const { sendBarcode, loading, error } = useSendBarcode();

  // 📷 Request permission
  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  // 📡 Handle scan
  const handleScan = async ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);
    setBarcodeData(data);

    const res = await sendBarcode(data);

    if (res) {
      console.log('✅ Sent to backend:', data);
    }
  };

  // 🔁 Toggle scanner
  const toggleScanner = () => {
    if (scanning) {
      setScanning(false);
      setScanned(false);
    } else {
      setScanning(true);
      setScanned(false);
      setBarcodeData(null);
    }
  };

  // ⏱ allow re-scan after 5s (change to 60s later)
  useEffect(() => {
    if (!scanned) return;

    const timeout = setTimeout(() => {
      setScanned(false);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [scanned]);

  if (!permission) {
    return <Text>Loading camera...</Text>;
  }

  if (!permission.granted) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Barcode Scanner</Text>

      {/* 📷 Camera */}
      {scanning && (
        <View style={styles.cameraWrapper}>
          <CameraView
            style={styles.camera}
            barcodeScannerSettings={{
              barcodeTypes: ['qr', 'ean13', 'code128'],
            }}
            onBarcodeScanned={scanned ? undefined : handleScan}
          />
        </View>
      )}

      {/* 📦 Result */}
      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Scanned Value:</Text>
        <Text style={styles.resultValue}>
          {barcodeData || 'No barcode scanned'}
        </Text>
      </View>

      {/* 🔘 Button */}
      <TouchableOpacity style={styles.button} onPress={toggleScanner}>
        <Text style={styles.buttonText}>
          {scanning ? 'Stop Scan' : 'Start Scan'}
        </Text>
      </TouchableOpacity>

      {/* 🔄 Status */}
      {loading && <Text>Sending...</Text>}
      {error && <Text style={{ color: 'red' }}>{error}</Text>}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  } as const,

  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: '600',
  } as const,

  cameraWrapper: {
    width: 260,
    height: 260,
    overflow: 'hidden',
    borderRadius: 12,
    marginBottom: 20,
  } as const,

  camera: {
    flex: 1,
  } as const,

  resultBox: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  } as const,

  resultLabel: {
    fontSize: 14,
    color: '#555',
  } as const,

  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
  } as const,

  button: {
    backgroundColor: 'black',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  } as const,

  buttonText: {
    color: 'white',
    fontWeight: '600',
  } as const,
};