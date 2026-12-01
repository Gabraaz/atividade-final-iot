import React from "react";
import { View, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import api from "./axios"
import {useState, useEffect} from "react"

const HomeScreen = () => {

  async function atualizarEstadoLED(){
    try{

      const response = await api.getLED();
      const valorRecebido = String(response.data.value).trim().toLocaleLowerCase();
      console.log("Valor receido: ", valorRecebido);

      setstateLED({
        value: valorRecebido === "true"
      });

    }
    catch (error){
      console.log("Erro ao consultar Feed: ", error.message)
    }
  }

  useEffect(() =>{
    
    atualizarEstadoLED();
    const intervalo = setInterval(atualizarEstadoLED, 3000);

    return () => {
      clearInterval(intervalo);
    }

  }, []);

  const[stateLED, setstateLED] = useState({value:false})

  const navigation = useNavigation();

    const handleCam = () => {
        navigation.navigate("Cam");
    }

  async function ledToggle(){
    try{
      const response = await api.toggleLED({value:`${!stateLED.value}`})
      setstateLED({value:!stateLED.value});
      console.log("Resposta:", response.data)
    }catch(error){
      console.log("Erro:", error.response.data)
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>

      
      <View style={{ marginBottom: 20 }}>
        <Button title="Abrir Câmera" onPress={handleCam} color="blue" />
      </View>

      <View>
        <Button
        title={stateLED.value ? "Desligar LED" : "Ligar LED"}
        color={stateLED.value ? "red" : "green"}
        onPress={() => ledToggle()}
        />
      </View>

      
    </View>
  );
};
export default HomeScreen;
