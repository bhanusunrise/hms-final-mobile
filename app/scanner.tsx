import LogoutButton from "@/components/auth/logout_buton";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useSendBarcode } from "../hooks/useSendBarcode";

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);

  const [barcodeData, setBarcodeData] = useState<string | null>(null);

  const { sendBarcode, loading, error } = useSendBarcode();

  // Request camera permission
  useEffect(() => {
    if (!permission) return;

    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  // Handle barcode scan
  const handleScan = async ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);
    setBarcodeData(data);

    const res = await sendBarcode(data);

    if (res) {
      console.log("Sent to backend:", data);
    }
  };

  // Toggle scanner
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

  // Allow re-scan after 5 seconds
  useEffect(() => {
    if (!scanned) return;

    const timeout = setTimeout(() => {
      setScanned(false);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [scanned]);

  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <Text>Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text>No access to camera</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <LogoutButton />
      </View>

      {/* Title */}
      <Text style={styles.title}>Barcode Scanner</Text>

      {/* Scanner Area */}
      <View style={styles.cameraWrapper}>
        {scanning ? (
          <CameraView
            style={styles.camera}
            barcodeScannerSettings={{
              barcodeTypes: [
                "aztec",
                "codabar",
                "code39",
                "code93",
                "code128",
                "datamatrix",
                "ean8",
                "ean13",
                "itf14",
                "pdf417",
                "qr",
                "upc_a",
                "upc_e",
              ],
            }}
            onBarcodeScanned={scanned ? undefined : handleScan}
          />
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderIcon}>📷</Text>

            <Text style={styles.placeholderTitle}>Scanner Ready</Text>

            <Text style={styles.placeholderText}>
              Press "Start Scan" to activate the camera
            </Text>
          </View>
        )}
      </View>

      {/* Result */}
      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Scanned Value</Text>

        <Text style={styles.resultValue}>
          {barcodeData || "No barcode scanned"}
        </Text>
      </View>

      {/* Scanner Button */}
      <TouchableOpacity style={styles.button} onPress={toggleScanner}>
        <Text style={styles.buttonText}>
          {scanning ? "Stop Scan" : "Start Scan"}
        </Text>
      </TouchableOpacity>

      {/* Status */}
      {loading && <Text style={styles.statusText}>Sending barcode...</Text>}

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 20,
    paddingTop: 60,
    alignItems: "center",
  } as const,

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  } as const,

  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  } as const,

  logo: {
    width: 60,
    height: 60,
  } as const,

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 24,
  } as const,

  cameraWrapper: {
    width: 280,
    height: 280,
    overflow: "hidden",
    borderRadius: 16,
    marginBottom: 24,
    backgroundColor: "#FFFFFF",
  } as const,

  camera: {
    flex: 1,
  } as const,

  resultBox: {
    alignItems: "center",
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 2,
  } as const,

  resultLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 6,
  } as const,

  resultValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  } as const,

  button: {
    backgroundColor: "#111827",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
  } as const,

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  } as const,

  statusText: {
    marginTop: 12,
    color: "#374151",
  } as const,

  errorText: {
    marginTop: 12,
    color: "#DC2626",
  } as const,

  placeholderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
  } as const,

  placeholderIcon: {
    fontSize: 64,
    marginBottom: 12,
  } as const,

  placeholderTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  } as const,

  placeholderText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
  } as const,
};
