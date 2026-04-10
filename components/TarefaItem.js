import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';

export default function TarefaItem({ tarefa, onRemover, onToggle }) {
  return (
    <View style={styles.container}>
      
      <Text style={[
        styles.texto,
        tarefa.concluida && styles.concluida
      ]}>
        {tarefa.texto}
      </Text>

      <Switch
        value={tarefa.concluida}
        onValueChange={() => onToggle(tarefa.id)}
      />

      <TouchableOpacity onPress={() => onRemover(tarefa.id)}>
        <Text style={styles.remover}>🗑️</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    marginVertical: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  texto: {
    fontSize: 16,
    flex: 1
  },
  concluida: {
    textDecorationLine: 'line-through',
    color: '#aaa'
  },
  remover: {
    fontSize: 18,
    marginLeft: 10
  }
});