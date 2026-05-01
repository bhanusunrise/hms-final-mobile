import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ResetPasswordScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Reset Password</Text>

      <TextInput placeholder="Enter Email" style={input} />

      <TouchableOpacity onPress={() => navigation.navigate('Otp')}>
        <Text>Send OTP</Text>
      </TouchableOpacity>
    </View>
  );
}

const input = { borderWidth: 1, padding: 10, marginVertical: 10 };