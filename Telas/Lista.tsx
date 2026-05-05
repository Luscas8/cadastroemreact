import { View, Text, FlatList, StyleSheet, TextInput, Button } from "react-native";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Aluno } from './Aluno';

export default function Lista() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [search, setSearch] = useState('');

  const carregarAlunos = useCallback(async () => {
    const alunosSalvos = await AsyncStorage.getItem('alunos');
    if (alunosSalvos) {
      setAlunos(JSON.parse(alunosSalvos));
    } else {
      setAlunos([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarAlunos();
    }, [carregarAlunos])
  );

  const removerAluno = async (matricula: string) => {
    const novosAlunos = alunos.filter(aluno => aluno.matricula !== matricula);
    setAlunos(novosAlunos);
    await AsyncStorage.setItem('alunos', JSON.stringify(novosAlunos));
  };

  const alunosFiltrados = alunos.filter(aluno =>
    aluno.nome.toLowerCase().includes(search.toLowerCase().trim()) ||
    aluno.matricula.includes(search.trim())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Alunos</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nome ou matrícula"
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={alunosFiltrados}
        keyExtractor={(item) => item.matricula}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nome}</Text>
            <Text style={styles.cardText}>Matrícula: {item.matricula}</Text>
            <Text style={styles.cardText}>Email: {item.email}</Text>
            <Text style={styles.cardText}>Telefone: {item.telefone}</Text>
            <Text style={styles.cardText}>Curso: {item.curso}</Text>
            <Button
              title="Remover"
              onPress={() => removerAluno(item.matricula)}
              color="#0c0c0c"
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  cardText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
});