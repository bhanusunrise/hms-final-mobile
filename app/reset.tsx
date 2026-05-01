import { router } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ResetScreen() {
  const [email, setEmail] = useState('');

  const handleSendOtp = () => {
    // later: call backend
    router.push('/otp');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>

      <Text style={styles.label}>Enter your email</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  } as const,

  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: '600',
  } as const,

  label: {
    marginBottom: 6,
  } as const,

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  } as const,

  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 8,
  } as const,

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  } as const,

  backText: {
    marginTop: 15,
    textAlign: 'center',
    color: '#555',
  } as const,
};