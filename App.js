import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import axios from "axios";

// Declaração do componente principal da aplicação
export default function App(){

  // Definição de onde será armazenado os usuários
  const [users, setUsers] = useState([]);

  // Definição da API base
  const API = "http://10.110.12.27:3000/users"

  // Função assíncrona GET a lista de usuários da API
  const fetchUsers = async () => {
    try {
      // Faz uma requisição GET para a URL API
      const response =  await axios.get(API);
      setUsers(response.data)
    } catch (error) {
      console.error("Error GET: ", error.message)
    }
  }

  // Função assincrna que chama DELETE
  const deleteUser = async (id) => {
    try {
      // Faz uma requisição DELETE para a URL da API informando o id
      await axios.delete(`${API}/${id}`);
      // Filtrar a lista de usuários removendo o id deletado
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Error DELETE: ", error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  },[]);

  // Retornar a tela do App - renderizar da tela
  return(
    <View style={styles.container}>
      <Text style={styles.title}>DELETE - Remover um Usuário</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.userItem}> 
            <Text>{item.name} - {item.email}</Text>
            <Button title="DELETE" onPress={()=> deleteUser(item.id)}></Button>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding: 20,
    marginTop: 40
  },
    title: {
      fontSize: 22,
      fontWeight:"bold",
      marginBottom:10
  },
  userItem: {
    marginVertical: 10
  }
})