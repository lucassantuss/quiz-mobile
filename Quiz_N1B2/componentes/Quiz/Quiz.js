import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';
import { obtemPerguntasPorTema } from '../../services/dbservice';

export default function TelaQuiz({ route, navigation }) {
  const { idTema, qtdPerguntas } = route.params;

  const [perguntas, setPerguntas] = useState([]);
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState([]);

  useEffect(() => {
    carregarPerguntas();
  }, []);

  async function carregarPerguntas() {
    try {
      let lista = await obtemPerguntasPorTema(idTema);

      // embaralhar perguntas
      lista.sort(() => Math.random() - 0.5);

      // pegar só a quantidade desejada
      lista = lista.slice(0, qtdPerguntas);

      setPerguntas(lista);
    } catch (e) {
      console.log(e);
    }
  }

  function responder(letra) {
    const perguntaAtual = perguntas[indice];
    const acertou = perguntaAtual.respostaCorreta === letra;

    const resposta = {
      pergunta: perguntaAtual.texto,
      alternativas: {
        A: perguntaAtual.altA,
        B: perguntaAtual.altB,
        C: perguntaAtual.altC,
        D: perguntaAtual.altD,
      },
      correta: perguntaAtual.respostaCorreta,
      marcada: letra,
      acertou: acertou,
    };

    setRespostas([...respostas, resposta]);

    if (indice + 1 < perguntas.length) {
      setIndice(indice + 1);
    } else {
      // terminou
      navigation.replace('Resultado', { respostas: [...respostas, resposta] });
    }
  }

  if (perguntas.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Carregando perguntas...</Text>
      </View>
    );
  }

  const perguntaAtual = perguntas[indice];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pergunta {indice + 1} de {perguntas.length}</Text>

      <Text style={styles.pergunta}>{perguntaAtual.texto}</Text>

      <TouchableOpacity style={styles.botao} onPress={() => responder('A')}>
        <Text style={styles.textoBotao}>A) {perguntaAtual.altA}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => responder('B')}>
        <Text style={styles.textoBotao}>B) {perguntaAtual.altB}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => responder('C')}>
        <Text style={styles.textoBotao}>C) {perguntaAtual.altC}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => responder('D')}>
        <Text style={styles.textoBotao}>D) {perguntaAtual.altD}</Text>
      </TouchableOpacity>
    </View>
  );
}
