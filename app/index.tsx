import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
  },
  text: {
    fontSize: 14,
    color: "gray",
    marginBottom: 5,
    marginTop: 10,
  },
  title: {
    fontSize: 14,
    color: "black",
    fontWeight: "bold",
    marginBottom: 30,
  },
  input: {
    width: "80%",
    padding: 12,
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "#fff",
    fontSize: 18,
    marginBottom: 15,
  },
  resultText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "green",
    marginTop: 15,
  },
});

export default function Index() {
  const [investMensal, setInvestMensal] = useState("");
  const [tempo, setTempo] = useState("");
  const [taxa, setTaxa] = useState("");
  const [valSemJuros, setValSemJuros] = useState<string | null>(null);
  const [valComJuros, setValComJuros] = useState<string | null>(null);

  const calcularTudo = () => {
    const investMensalNum: number = parseFloat(investMensal);
    let taxaNum: number = parseFloat(taxa);
    const tempoNum: number = parseInt(tempo);

    taxaNum = taxaNum / 100;

    if (isNaN(investMensalNum) || isNaN(taxaNum) || isNaN(tempoNum) ||
        investMensalNum <= 0 || taxaNum < 0 || tempoNum <= 0) {
      Alert.alert('Erro de Entrada', 'Por favor, insira valores numéricos válidos e positivos para Investimento Mensal, Taxa e Número de Meses.');
      setValSemJuros(null);
      setValComJuros(null);
      return;
    }

    const resultadoValSemJuros: number = investMensalNum * tempoNum;
    setValSemJuros(resultadoValSemJuros.toFixed(2));

    let resultadoValComJuros: number = 0;

    if (taxaNum === 0) {
        resultadoValComJuros = resultadoValSemJuros;
    } else {
        resultadoValComJuros = investMensalNum * (((1 + taxaNum) ** tempoNum - 1) / taxaNum);
    }
    
    setValComJuros(resultadoValComJuros.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SIMULADOR DE INVESTIMENTO</Text>
      
      <Text style={styles.text}>Investimento Mensal:</Text>
      <TextInput
        placeholder="Digite o valor a investir mensalmente"
        value={investMensal}
        onChangeText={setInvestMensal}
        style={styles.input}
        keyboardType="numeric"
      />
      
      <Text style={styles.text}>Taxa de juros ao mês (%):</Text>
      <TextInput
        placeholder="Digite a taxa em porcentagem (ex: 0.5 para 0.5%, 1 para 1%)"
        value={taxa}
        onChangeText={setTaxa}
        style={styles.input}
        keyboardType="numeric"
      />
      
      <Text style={styles.text}>Número de meses:</Text>
      <TextInput
        placeholder="Digite o número total de meses"
        value={tempo}
        onChangeText={setTempo}
        style={styles.input}
        keyboardType="numeric"
      />
      
      <Button title="Calcular" onPress={calcularTudo}></Button>
      
      {valComJuros !== null && valSemJuros !== null && (
        <>
          <Text style={styles.resultText}>Valor Total com juros compostos: R$ {valComJuros}</Text>
          <Text style={styles.resultText}>Valor total sem juros: R$ {valSemJuros}</Text>
        </>
      )}
    </View>
  );
}