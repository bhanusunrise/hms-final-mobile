import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../hooks/useAuth";

export default function OtpScreen() {
  const params = useLocalSearchParams();

  const email = Array.isArray(params.email) ? params.email[0] : params.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef<TextInput[]>([]);

  const { verifyOtp, loading, error } = useAuth();

  const handleChange = (text: string, index: number) => {
    if (!/^\d*$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;

    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleClear = () => {
    setOtp(["", "", "", "", "", ""]);
    inputs.current[0]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join("").trim();

    const success = await verifyOtp(email!, code);

    if (success) {
      router.replace("/scanner");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "android" ? "height" : "padding"}
    >
      <Image
        source={require("../assets/images/icon.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.card}>
        <Text style={styles.title}>Verify OTP</Text>

        <Text style={styles.subtitle}>Enter the verification code sent to</Text>

        <Text style={styles.email}>{email}</Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                if (ref) {
                  inputs.current[index] = ref;
                }
              }}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              keyboardType="number-pad"
              maxLength={1}
              style={styles.otpInput}
            />
          ))}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.button}
            onPress={handleVerify}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Verifying..." : "Verify"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            disabled={loading}
          >
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    justifyContent: "center",
    paddingHorizontal: 24,
  } as const,

  logo: {
    width: 160,
    height: 160,
    alignSelf: "center",
    marginBottom: 24,
  } as const,

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 4,
  } as const,

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
    color: "#111827",
  } as const,

  subtitle: {
    textAlign: "center",
    color: "#6B7280",
  } as const,

  email: {
    textAlign: "center",
    fontWeight: "600",
    color: "#111827",
    marginTop: 6,
    marginBottom: 24,
  } as const,

  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  } as const,

  otpInput: {
    width: 40,
    height: 42,
    marginHorizontal: 1,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "600",
  } as const,

  buttonRow: {
    flexDirection: "row",
    gap: 10,
  } as const,

  clearButton: {
    flex: 1,
    backgroundColor: "#E5E7EB",
    paddingVertical: 15,
    borderRadius: 12,
    justifyContent: "center",
  } as const,

  clearButtonText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  } as const,

  button: {
    flex: 1,
    backgroundColor: "#111827",
    paddingVertical: 15,
    borderRadius: 12,
  } as const,

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  } as const,

  errorText: {
    color: "#DC2626",
    marginTop: 12,
    textAlign: "center",
  } as const,
};
