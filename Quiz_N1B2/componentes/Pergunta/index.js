import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, Keyboard} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from './styles';
import {
  adicionaPergunta,
  obtemPerguntasPorTema,
  alteraPergunta,
  excluiPergunta,
  obtemTemas,
} from '../../services/dbservice';

export default function TelaPerguntas() {
  const [id, setId] = useState(undefined);
  const [texto, setTexto] = useState('');
  const [altA, setAltA] = useState('');
  const [altB, setAltB] = useState('');
  const [altC, setAltC] = useState('');
  const [altD, setAltD] = useState('');
  const [respostaCorreta, setRespostaCorreta] = useState('A');

  const [temas, setTemas] = useState([]);
  const [temaSelecionado, setTemaSelecionado] = useState(null);

  const [perguntas, setPerguntas] = useState([]);

  useEffect(() => {
    carregarTemas();
  }, []);

  useEffect(() => {
    if (temaSelecionado) carregarPerguntas(temaSelecionado);
  }, [temaSelecionado]);

  async function carregarTemas() {
    try {
      let lista = await obtemTemas();
      setTemas(lista);
      if (lista.length > 0) setTemaSelecionado(lista[0].id);
    } catch (e) {
      console.log(e);
    }
  }

  async function carregarPerguntas(idTema) {
    try {
      let lista = await obtemPerguntasPorTema(idTema);
      setPerguntas(lista);
    } catch (e) {
      console.log(e);
    }
  }

  async function salvarPergunta() {
    if (!texto.trim() || !altA.trim() || !altB.trim() || !altC.trim() || !altD.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    try {
      let sucesso = false;
      let obj = {
        id: id,
        idTema: temaSelecionado,
        texto,
        altA,
        altB,
        altC,
        altD,
        respostaCorreta,
      };

      if (id === undefined) {
        sucesso = await adicionaPergunta(obj);
      } else {
        sucesso = await alteraPergunta(obj);
      }

      if (sucesso) {
        Alert.alert('Sucesso', 'Pergunta salva com sucesso!');
        limparCampos();
        carregarPerguntas(temaSelecionado);
      } else {
        Alert.alert('Erro', 'Não foi possível salvar a pergunta.');
      }
    } catch (e) {
      Alert.alert(e.toString());
    }
  }

  function editarPergunta(item) {
    setId(item.id);
    setTexto(item.texto);
    setAltA(item.altA);
    setAltB(item.altB);
    setAltC(item.altC);
    setAltD(item.altD);
    setRespostaCorreta(item.respostaCorreta);
  }

  async function removerPergunta(idPergunta) {
    Alert.alert('Confirmação', 'Deseja excluir esta pergunta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        onPress: async () => {
          try {
            let sucesso = await excluiPergunta(idPergunta);
            if (sucesso) {
              Alert.alert('Sucesso', 'Pergunta excluída!');
              carregarPerguntas(temaSelecionado);
            }
          } catch (e) {
            Alert.alert(e.toString());
          }
        },
      },
    ]);
  }

  function limparCampos() {
    setId(undefined);
    setTexto('');
    setAltA('');
    setAltB('');
    setAltC('');
    setAltD('');
    setRespostaCorreta('A');
    Keyboard.dismiss();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Perguntas</Text>

      {/* Selecionar Tema */}
      <Text style={styles.label}>Tema</Text>
      <Picker
        selectedValue={temaSelecionado}
        style={styles.picker}
        onValueChange={(itemValue) => setTemaSelecionado(itemValue)}
      >
        {temas.map((tema) => (
          <Picker.Item key={tema.id} label={tema.nome} value={tema.id} />
        ))}
      </Picker>

      {/* Pergunta e alternativas */}
      <TextInput
        style={styles.input}
        placeholder="Digite a pergunta"
        value={texto}
        onChangeText={setTexto}
      />
      <TextInput
        style={styles.input}
        placeholder="Alternativa A"
        value={altA}
        onChangeText={setAltA}
      />
      <TextInput
        style={styles.input}
        placeholder="Alternativa B"
        value={altB}
        onChangeText={setAltB}
      />
      <TextInput
        style={styles.input}
        placeholder="Alternativa C"
        value={altC}
        onChangeText={setAltC}
      />
      <TextInput
        style={styles.input}
        placeholder="Alternativa D"
        value={altD}
        onChangeText={setAltD}
      />

      <Text style={styles.label}>Alternativa correta:</Text>
      <Picker
        selectedValue={respostaCorreta}
        style={styles.picker}
        onValueChange={(itemValue) => setRespostaCorreta(itemValue)}
      >
        <Picker.Item label="A" value="A" />
        <Picker.Item label="B" value="B" />
        <Picker.Item label="C" value="C" />
        <Picker.Item label="D" value="D" />
      </Picker>

      {/* Botões */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TouchableOpacity style={styles.botao} onPress={salvarPergunta}>
          <Text style={styles.textoBotao}>
            {id === undefined ? 'Salvar Pergunta' : 'Atualizar Pergunta'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, { backgroundColor: '#aaa' }]}
          onPress={limparCampos}
        >
          <Text style={styles.textoBotao}>Cancelar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitulo}>Perguntas cadastradas:</Text>
      <FlatList
        data={perguntas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <Text style={styles.textoLista}>{item.texto}</Text>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={[styles.botaoAcao, { backgroundColor: '#ffa500' }]}
                onPress={() => editarPergunta(item)}
              >
                <Text style={styles.textoBotao}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.botaoAcao, { backgroundColor: '#ff4444' }]}
                onPress={() => removerPergunta(item.id)}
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