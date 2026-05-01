import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../hooks/useAuth';

export default function OtpScreen() {
  const params = useLocalSearchParams();

  const email = Array.isArray(params.email)
    ? params.email[0]
    : params.email;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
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

  const handleVerify = async () => {
    const code = otp.join('').trim();

    console.log('EMAIL:', email);
    console.log('OTP:', code);

    const success = await verifyOtp(email!, code);

    if (success) {
      router.replace('/scanner');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Enter OTP</Text>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) inputs.current[index] = ref;
            }}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            keyboardType="number-pad"
            maxLength={1}
            style={{
              width: 45,
              height: 55,
              borderWidth: 1,
              textAlign: 'center',
              fontSize: 20,
            }}
          />
        ))}
      </View>

      <TouchableOpacity
        onPress={handleVerify}
        style={{ backgroundColor: 'black', padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Verifying...' : 'Verify'}
        </Text>
      </TouchableOpacity>

      {error && <Text style={{ color: 'red' }}>{error}</Text>}
    </View>
  );
}