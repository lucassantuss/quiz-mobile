import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // precisa instalar: npx expo install @react-native-picker/picker
import styles from './styles';
import { obtemTemas, obtemPerguntasPorTema } from '../../services/dbservice';

export default function TelaJogar({ navigation }) {
  const [temas, setTemas] = useState([]);
  const [temaSelecionado, setTemaSelecionado] = useState(null);
  const [qtdDisponivel, setQtdDisponivel] = useState(0);
  const [qtdEscolhida, setQtdEscolhida] = useState('');

  useEffect(() => {
    carregarTemas();
  }, []);

  async function carregarTemas() {
    try {
      const lista = await obtemTemas();
      setTemas(lista);
      if (lista.length > 0) {
        setTemaSelecionado(lista[0].id);
        contarPerguntas(lista[0].id);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function contarPerguntas(idTema) {
    try {
      const lista = await obtemPerguntasPorTema(idTema);
      setQtdDisponivel(lista.length);
    } catch (e) {
      console.log(e);
    }
  }

  function iniciarQuiz() {
    const qtd = parseInt(qtdEscolhida);

    if (!temaSelecionado) {
      Alert.alert('Erro', 'Selecione um tema.');
      return;
    }

    if (isNaN(qtd) || qtd <= 0) {
      Alert.alert('Erro', 'Digite uma quantidade válida de perguntas.');
      return;
    }

    if (qtd > qtdDisponivel) {
      Alert.alert('Erro', `O tema escolhido só possui ${qtdDisponivel} perguntas.`);
      return;
    }

    // navega para tela de Quiz (precisa ter configurado no App.js o navigation)
    navigation.navigate('Quiz', {
      idTema: temaSelecionado,
      qtdPerguntas: qtd,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Configuração do Quiz</Text>

      <Text style={styles.label}>Tema</Text>
      <Picker
        selectedValue={temaSelecionado}
        style={styles.picker}
        onValueChange={(valor) => {
          setTemaSelecionado(valor);
          contarPerguntas(valor);
        }}
      >
        {temas.map((tema) => (
          <Picker.Item key={tema.id} label={tema.nome} value={tema.id} />
        ))}
      </Picker>

      <Text style={styles.label}>
        Perguntas disponíveis: {qtdDisponivel}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Quantas perguntas deseja jogar?"
        keyboardType="numeric"
        value={qtdEscolhida}
        onChangeText={setQtdEscolhida}
      />

      <TouchableOpacity style={styles.botao} onPress={iniciarQuiz}>
        <Text style={styles.textoBotao}>Iniciar Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}
