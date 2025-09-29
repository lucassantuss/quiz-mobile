import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10,
  },
  label: {
    marginTop: 10,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    marginTop: 5,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  botao: {
    marginTop: 10,
    backgroundColor: '#007BFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
itemLista: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 12,
  borderBottomWidth: 1,
  borderBottomColor: '#ccc',
},
textoLista: {
  flex: 1,              // ocupa o espaço disponível
  fontSize: 16,
  flexWrap: 'wrap',     // permite quebra de linha
  marginRight: 10,      // dá um espacinho antes dos botões
},
  botaoAcao: {
    marginLeft: 5,
    padding: 8,
    borderRadius: 5,
  },
});

export default styles;