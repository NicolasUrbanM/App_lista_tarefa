import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Pressable, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';

// o keyboardAvoidingView faz com que o teclado não cubra o input

// interface para tipagem de dados
type Tarefa = {
  id: string;
  texto: string;
  concluida: boolean;
};


// função principal
export default function App() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState('');

  // função adicionar tarefas
  const adicionarTarefa = () => {
    if (novaTarefa.trim() !== '') {
      setTarefas([...tarefas, { id: Date.now().toString(), texto: novaTarefa, concluida: false }]);
      setNovaTarefa('');
    }
  };

  // função remover tarefas
  const removerTarefa = (idToRemove: string) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== idToRemove));
  };

  // função alternar tarefas concluídas
  const alternarConcluida = (idToToggle: string) => {
    setTarefas(tarefas.map(tarefa =>
      tarefa.id === idToToggle ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  };


  // renderização da tela

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* titulo */}
      <Text style={styles.title}>Lista de Tarefas</Text>
      <Text style={styles.text}>Nicolas Urban</Text>

      {/* imagem */}
      <Image style={styles.image} source={{ uri: 'https://framerusercontent.com/images/LZmAZDRoj4KGFHQG5C7kgLJSJPg.jpg?width=1254&height=836' }}></Image>

      {/* contador de tarefas */}
      <View style={styles.contadorContainer}>
        <Text style={styles.contadorTexto}>Total: {tarefas.length}</Text>
        <Text style={styles.contadorTexto}>Concluídas: {tarefas.filter(t => t.concluida).length}</Text>
      </View>

      {/* lista de tarefas */}
      <ScrollView style={styles.listaContainer} contentContainerStyle={styles.listaContent}>
        {
          tarefas.map((tarefa) => (
            <View key={tarefa.id} style={styles.elementos}>

              <Pressable style={styles.tarefaTextoContainer} onPress={() => alternarConcluida(tarefa.id)}>
                <Text style={[styles.itens, tarefa.concluida && styles.itemConcluido]}>
                  {tarefa.concluida ? '✓ ' : '○ '} {tarefa.texto}
                </Text>
              </Pressable>

              <Pressable style={styles.botaoRemover} onPress={() => removerTarefa(tarefa.id)}>
                <Text style={styles.textoBotaoRemover}>X</Text>
              </Pressable>
            </View>
          ))
        }
      </ScrollView>

      {/* input para adicionar tarefas */}
      <View style={styles.inputContainer}>

        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa"
          onChangeText={text => setNovaTarefa(text)}
          value={novaTarefa}
        />
        <Pressable style={styles.button} onPress={adicionarTarefa}>
          <Text style={styles.buttonText}>Adicionar</Text>
        </Pressable>

      </View>

      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}


//css do app

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingTop: 50,
  },
  title: {
    color: 'black',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
    padding: 8,
  },
  text: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
    padding: 8,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  contadorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginBottom: 10,
  },
  contadorTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  listaContainer: {
    width: '100%',
    flex: 1,
  },
  listaContent: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  elementos: {
    backgroundColor: '#c1c1c1',
    borderRadius: 5,
    marginVertical: 5,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
  },
  tarefaTextoContainer: {
    flex: 1,
    marginRight: 10,
  },
  itens: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemConcluido: {
    textDecorationLine: 'line-through',
    color: '#555',
  },
  botaoRemover: {
    backgroundColor: '#ff4444',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  textoBotaoRemover: {
    color: 'white',
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    width: '100%',
    backgroundColor: '#f8f8f8',
    borderTopWidth: 1,
    borderColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginRight: 10,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});