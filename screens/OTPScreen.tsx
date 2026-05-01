import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function OtpScreen({ navigation }: any) {
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Enter OTP</Text>

      {/* TODO: Replace with proper OTP inputs */}
      <Text style={{ marginVertical: 20 }}>______</Text>

      <TouchableOpacity onPress={() => navigation.navigate('Scanner')}>
        <Text>Verify</Text>
      </TouchableOpacity>

      {timer === 0 ? (
        <TouchableOpacity onPress={() => setTimer(60)}>
          <Text>Resend OTP</Text>
        </TouchableOpacity>
      ) : (
        <Text>Resend in {timer}s</Text>
      )}
    </View>
  );
}