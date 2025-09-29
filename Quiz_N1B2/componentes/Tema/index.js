import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, Keyboard } from 'react-native';
import styles from './styles';
import { adicionaTema, obtemTemas, alteraTema, excluiTema } from '../../services/dbservice';

export default function TelaTemas() {
  const [id, setId] = useState(undefined);
  const [nomeTema, setNomeTema] = useState('');
  const [temas, setTemas] = useState([]);

  // Carregar temas ao abrir a tela
  useEffect(() => {
    carregarTemas();
  }, []);

  async function carregarTemas() {
    try {
      let lista = await obtemTemas();
      setTemas(lista);
    } catch (e) {
      console.log(e);
    }
  }

  async function salvarTema() {
    if (!nomeTema.trim()) {
      Alert.alert('Erro', 'Digite um nome para o tema.');
      return;
    }

    try {
      let sucesso = false;
      if (id === undefined) {
        sucesso = await adicionaTema(nomeTema);
      } else {
        sucesso = await alteraTema(id, nomeTema);
      }

      if (sucesso) {
        Alert.alert('Sucesso', 'Tema salvo com sucesso!');
        limparCampos();
        carregarTemas();
      } else {
        Alert.alert('Erro', 'Não foi possível salvar o tema.');
      }
    } catch (e) {
      Alert.alert(e.toString());
    }
  }

  function editarTema(tema) {
    setId(tema.id);
    setNomeTema(tema.nome);
  }

  async function removerTema(identificador) {
    Alert.alert(
      'Confirmação',
      'Deseja realmente excluir este tema?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          onPress: async () => {
            try {
              let sucesso = await excluiTema(identificador);
              if (sucesso) {
                Alert.alert('Sucesso', 'Tema excluído com sucesso!');
                carregarTemas();
              }
            } catch (e) {
              Alert.alert(e.toString());
            }
          },
        },
      ]
    );
  }

  function limparCampos() {
    setId(undefined);
    setNomeTema('');
    Keyboard.dismiss();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Temas</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do tema"
        value={nomeTema}
        onChangeText={setNomeTema}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TouchableOpacity style={styles.botao} onPress={salvarTema}>
          <Text style={styles.textoBotao}>
            {id === undefined ? 'Salvar Tema' : 'Atualizar Tema'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, { backgroundColor: '#aaa' }]} onPress={limparCampos}>
          <Text style={styles.textoBotao}>Cancelar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitulo}>Temas cadastrados:</Text>

      <FlatList
        data={temas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <Text style={styles.textoLista}>{item.nome}</Text>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={[styles.botaoAcao, { backgroundColor: '#ffa500' }]}
                onPress={() => editarTema(item)}
              >
                <Text style={styles.textoBotao}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.botaoAcao, { backgroundColor: '#ff4444' }]}
                onPress={() => removerTema(item.id)}
              >
                <Text style={styles.textoBotao}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
