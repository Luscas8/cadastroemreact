import { View, TextInput, Button, Alert, StyleSheet, Text } from "react-native";
import { useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Cadastro ({navigation}: any) {
  const [nome, setNome] = useState('');
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [curso, setCurso] = useState('');
  

  const salvarAluno = async () => {
    if (!nome.trim() || !matricula.trim() || !senha.trim() || !email.trim() || !telefone.trim() || !curso.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    const aluno = { 
      nome: nome.trim(), 
      matricula: matricula.trim(), 
      senha: senha.trim(), 
      email: email.trim(), 
      telefone: telefone.trim(), 
      curso: curso.trim() 
    };
    try {
      const alunosExistentes = await AsyncStorage.getItem('alunos');
      const alunos = alunosExistentes ? JSON.parse(alunosExistentes) : [];
      alunos.push(aluno);
      await AsyncStorage.setItem('alunos', JSON.stringify(alunos));
      Alert.alert('Sucesso', 'Aluno cadastrado!');
      navigation.navigate('Lista');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao salvar');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Aluno</Text>
      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Matrícula" value={matricula} onChangeText={setMatricula} />
      <TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Telefone" value={telefone} onChangeText={setTelefone} />
      <TextInput style={styles.input} placeholder="Curso" value={curso} onChangeText={setCurso} />
      <Button title="Cadastrar" onPress={salvarAluno} color="#0c0c0c" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
});

