import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Conselho = {
  id: number;
  advice: string;
};

export default function App() {
  const [conselho, setConselho] = useState('');

  async function buscarConselho() {
    try {
      const resposta = await fetch('https://api.adviceslip.com/advice');
      const data = await resposta.json();


      setConselho(data.slip.advice);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={buscarConselho}>
        <Text style={styles.buttonText}>Ver Conselho</Text>
      </TouchableOpacity>
      <Text>{conselho}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffff',
  },
  button: {
    backgroundColor: 'red',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 24,
    color: '#fff',
  },
});
