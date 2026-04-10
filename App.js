import { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TarefaItem from './components/TarefaItem';

export default function App() {

  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  // 🔄 Carregar tarefas ao abrir
  useEffect(() => {
    carregarTarefas();
  }, []);

  const carregarTarefas = async () => {
    try {
      const dados = await AsyncStorage.getItem('tarefas');
      if (dados) {
        setTarefas(JSON.parse(dados));
      }
    } catch (e) {
      console.log('Erro ao carregar', e);
    }
  };

  const salvarTarefas = async (lista) => {
    try {
      await AsyncStorage.setItem('tarefas', JSON.stringify(lista));
    } catch (e) {
      console.log('Erro ao salvar', e);
    }
  };

  // ➕ Adicionar tarefa
  const adicionarTarefa = () => {
    if (!texto.trim()) return;

    const nova = {
      id: Date.now().toString(),
      texto,
      concluida: false
    };

    const novaLista = [...tarefas, nova];
    setTarefas(novaLista);
    salvarTarefas(novaLista);
    setTexto('');
  };

  // ❌ Remover tarefa
  const removerTarefa = (id) => {
    const novaLista = tarefas.filter(t => t.id !== id);
    setTarefas(novaLista);
    salvarTarefas(novaLista);
  };

  // 🔁 Alternar concluída
  const alternarConcluida = (id) => {
    const novaLista = tarefas.map(t =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    );

    setTarefas(novaLista);
    salvarTarefas(novaLista);
  };

  // 🧹 Limpar tudo
  const limparTudo = async () => {
    setTarefas([]);
    await AsyncStorage.removeItem('tarefas');
  };

  // 📊 Contador de pendentes
  const pendentes = tarefas.filter(t => !t.concluida).length;

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Tarefas Pendentes: {pendentes}
      </Text>

      <TextInput
        value={texto}
        onChangeText={setTexto}
        placeholder="Nova tarefa..."
        style={styles.input}
      />

      <Button title="Adicionar" onPress={adicionarTarefa} />

      <Button title="Limpar tudo" onPress={limparTudo} color="red" />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TarefaItem
            tarefa={item}
            onRemover={removerTarefa}
            onToggle={alternarConcluida}
          />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    paddingTop: 60
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    fontSize: 16
  }
});