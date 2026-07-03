import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [name, setName] = useState('');

  const handleLogin = () => {
    if (name.trim() === '') {
      Alert.alert('Erro', 'Por favor, digite seu nome.');
      return;
    }

    navigation.navigate('Home', { name: name });
  };
  //funcao para armazenar o nome

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={name}
        onChangeText={setName}
      />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}
//botao de enviar

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
    fontSize: 16,
  },
});