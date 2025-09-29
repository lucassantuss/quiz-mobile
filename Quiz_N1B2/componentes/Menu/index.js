import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function TelaMenu({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📚 Sistema de Quiz</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Temas')}
      >
        <Text style={styles.textoBotao}>Gerenciar Temas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Perguntas')}
      >
        <Text style={styles.textoBotao}>Gerenciar Perguntas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Jogar')}
      >
        <Text style={styles.textoBotao}>Jogar Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}
