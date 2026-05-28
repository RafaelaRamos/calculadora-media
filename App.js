import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [nota3, setNota3] = useState("");

  const [resultadoNome, setResultadoNome] = useState("");
  const [resultadoEmail, setResultadoEmail] = useState("");
  const [resultadoNotas, setResultadoNotas] = useState("");
  const [media, setMedia] = useState("");

  const [mostrarResultado, setMostrarResultado] = useState(false);

  function calcularMedia() {
    const n1 = parseFloat(nota1) || 0;
    const n2 = parseFloat(nota2) || 0;
    const n3 = parseFloat(nota3) || 0;

    const resultado = (n1 + n2 + n3) / 3;

    setResultadoNome(nome);
    setResultadoEmail(email);
    setResultadoNotas(`${n1}, ${n2}, ${n3}`);
    setMedia(resultado.toFixed(2));

    setMostrarResultado(true);
  }

  function limparCampos() {
    setNome("");
    setEmail("");

    setNota1("");
    setNota2("");
    setNota3("");

    setResultadoNome("");
    setResultadoEmail("");
    setResultadoNotas("");
    setMedia("");

    setMostrarResultado(false);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>
        Calculadora de Média
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o email"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.row}>
        <TextInput
          style={styles.inputNota}
          placeholder="Nota 1"
          keyboardType="numeric"
          value={nota1}
          onChangeText={setNota1}
        />

        <TextInput
          style={styles.inputNota}
          placeholder="Nota 2"
          keyboardType="numeric"
          value={nota2}
          onChangeText={setNota2}
        />

        <TextInput
          style={styles.inputNota}
          placeholder="Nota 3"
          keyboardType="numeric"
          value={nota3}
          onChangeText={setNota3}
        />
      </View>

      <View style={styles.containerBotoes}>
        <TouchableOpacity
          style={styles.botao}
          onPress={calcularMedia}
        >
          <Text style={styles.textoBotao}>
            CALCULAR MÉDIA
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoReiniciar}
          onPress={limparCampos}
        >
          <Text style={styles.textoBotao}>
            REINICIAR
          </Text>
        </TouchableOpacity>
      </View>

      {mostrarResultado && (
        <>
          <Text style={styles.resultadoTitulo}>
            Resultados
          </Text>

          <Resultado
            titulo="Nome: "
            resultado={resultadoNome}
          />

          <Resultado
            titulo="Email: "
            resultado={resultadoEmail}
          />

          <Resultado
            titulo="Notas: "
            resultado={resultadoNotas}
          />

          <Resultado
            titulo="Média: "
            resultado={media}
          />
        </>
      )}
    </ScrollView>
  );
}

function Resultado({ titulo, resultado }) {
  return (
    <View style={styles.resultadoContainer}>
      <Text style={styles.resultadoTituloTexto}>
        {titulo}
      </Text>

      <Text style={styles.resultadoTexto}>
        {resultado}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    gap: 10,
  },

  inputNota: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },

  containerBotoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 20,
  },

  botao: {
    flex: 1,
    backgroundColor: "#007BFF",
    height: 55,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  botaoReiniciar: {
    flex: 1,
    backgroundColor: "#FF0000",
    height: 55,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  resultadoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },

  resultadoContainer: {
    flexDirection: "row",
    marginBottom: 8,
  },

  resultadoTituloTexto: {
    fontSize: 16,
  },

  resultadoTexto: {
    fontSize: 16,
    fontWeight: "bold",
  },
});