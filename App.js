import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';

export default function App() {
  const [angka1, setAngka1] = useState('');
  const [angka2, setAngka2] = useState('');
  const [hasil, setHasil] = useState(0);

  const tambah = () => setHasil(parseFloat(angka1) + parseFloat(angka2));
  const kurang = () => setHasil(parseFloat(angka1) - parseFloat(angka2));
  const kali = () => setHasil(parseFloat(angka1) * parseFloat(angka2));
  const bagi = () => setHasil(parseFloat(angka1) / parseFloat(angka2));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kalkulator Sederhana</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan angka pertama"
        keyboardType="numeric"
        value={angka1}
        onChangeText={setAngka1}
      />
      <TextInput
        style={styles.input}
        placeholder="Masukkan angka kedua"
        keyboardType="numeric"
        value={angka2}
        onChangeText={setAngka2}
      />
      
      <View style={styles.buttonRow}>
        <Button title="+" onPress={tambah} />
        <Button title="-" onPress={kurang} />
        <Button title="×" onPress={kali} />
        <Button title="÷" onPress={bagi} />
      </View>

      <Text style={styles.result}>Hasil: {hasil}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginVertical: 10,
    width: '80%',
    borderRadius: 5,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
    marginVertical: 15,
  },
  result: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});