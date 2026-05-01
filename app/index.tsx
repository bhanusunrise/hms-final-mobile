import { router } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../hooks/useAuth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, loading, error } = useAuth();

  const handleLogin = async () => {
    const success = await login(email, password);

    if (success) {
      router.push({
        pathname: '/otp',
        params: { email }, // 🔥 pass email
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>
          {loading ? 'Loading...' : 'Login'}
        </Text>
      </TouchableOpacity>

      {error && <Text style={{ color: 'red' }}>{error}</Text>}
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
  } as const,

  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  } as const,

  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 8,
  } as const,

  buttonText: {
    color: 'white',
    textAlign: 'center',
  } as const,
};