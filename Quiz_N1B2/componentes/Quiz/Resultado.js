import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function TelaResultado({ route, navigation }) {
  const { respostas } = route.params;

  const total = respostas.length;
  const acertos = respostas.filter((r) => r.acertou).length;
  const percentual = ((acertos / total) * 100).toFixed(1);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Resultado do Quiz</Text>

      <Text style={styles.resumo}>
        Você acertou {acertos} de {total} perguntas ({percentual}%)
      </Text>

      <FlatList
        data={respostas}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.itemLista}>
            <Text style={styles.pergunta}>
              {index + 1}) {item.pergunta}
            </Text>
            <Text
              style={{
                color: item.acertou ? 'green' : 'red',
                fontWeight: 'bold',
              }}
            >
              Sua resposta: {item.marcada}) {item.alternativas[item.marcada]}
            </Text>
            {!item.acertou && (
              <Text style={{ color: 'blue' }}>
                Correta: {item.correta}) {item.alternativas[item.correta]}
              </Text>
            )}
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.textoBotao}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}