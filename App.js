// App.js

import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet
} from 'react-native';

import { Picker } from '@react-native-picker/picker';

export default function App() {

  const [nome, setNome] = useState('');
  const [lanche, setLanche] = useState('Hambúrguer');
  const [observacao, setObservacao] = useState('');
  const [pedido, setPedido] = useState('');

  function fazerPedido() {

    setPedido(
      `Pedido de: ${nome}
Lanche: ${lanche}
Observação: ${observacao}`
    );
  }

  function imagemLanche() {

    if (lanche == 'Hambúrguer') {
      return require('./assets/hamburguer.png');
    }

    if (lanche == 'Pizza') {
      return require('./assets/pizza.png');
    }

    return require('./assets/hotdog.png');
  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Lanchonete App
      </Text>

      <TextInput
        placeholder='Digite seu nome'
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.texto}>
        Escolha seu lanche:
      </Text>

      <Picker
        selectedValue={lanche}
        style={styles.picker}
        onValueChange={(itemValue) => setLanche(itemValue)}
      >

        <Picker.Item
          label='Hambúrguer'
          value='Hambúrguer'
        />

        <Picker.Item
          label='Pizza'
          value='Pizza'
        />

        <Picker.Item
          label='Hot Dog'
          value='Hot Dog'
        />

      </Picker>

      <Image
        source={imagemLanche()}
        style={styles.imagem}
      />

      <TextInput
        placeholder='Observações (ex: sem cebola)'
        style={styles.inputObs}
        value={observacao}
        onChangeText={setObservacao}
        multiline={true}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={fazerPedido}
      >

        <Text style={styles.textoBotao}>
          Fazer Pedido
        </Text>

      </TouchableOpacity>

      <Text style={styles.resultado}>
        {pedido}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E8E08F',
    padding: 30,
    margin: 20,
    borderWidth: 5,
    borderColor: '#DDD',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    backgroundColor: '#EFE8A0',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },

  texto: {
    fontSize: 20,
    marginBottom: 10,
  },

  picker: {
    backgroundColor: '#FFF',
    marginBottom: 20,
  },

  imagem: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 20,
  },

  inputObs: {
    borderWidth: 1,
    borderColor: '#CCC',
    backgroundColor: '#EFE8A0',
    padding: 10,
    borderRadius: 5,
    height: 80,
    marginBottom: 20,
  },

  botao: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },

  textoBotao: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  resultado: {
    textAlign: 'center',
    fontSize: 18,
  },

});