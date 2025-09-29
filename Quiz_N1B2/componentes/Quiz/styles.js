import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // layout geral
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  // títulos e textos
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  resumo: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  pergunta: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // campos de entrada
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  // botões principais
  botao: {
    marginTop: 10,
    backgroundColor: '#007BFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  // lista de resultados
  itemLista: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

export default styles;
