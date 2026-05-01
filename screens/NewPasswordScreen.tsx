import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function NewPasswordScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Set New Password</Text>

      <TextInput placeholder="New Password" secureTextEntry style={input} />
      <TextInput placeholder="Retype Password" secureTextEntry style={input} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text>Update Password</Text>
      </TouchableOpacity>
    </View>
  );
}

const input = { borderWidth: 1, padding: 10, marginBottom: 10 };