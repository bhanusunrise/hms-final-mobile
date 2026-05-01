import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput placeholder="Email" style={input} />
      <TextInput placeholder="Password" secureTextEntry style={input} />

      <TouchableOpacity
        style={button}
        onPress={() => navigation.navigate('Otp')}
      >
        <Text style={btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Reset')}>
        <Text style={{ marginTop: 10 }}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
}

const input = { borderWidth: 1, padding: 10, marginBottom: 10 };
const button = { backgroundColor: 'black', padding: 15 };
const btnText = { color: 'white', textAlign: 'center' as const };