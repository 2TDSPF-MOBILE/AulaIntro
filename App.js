import { Text,StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimeiroComp,{SegundaFuncao} from "./src/Components/PrimeiroComp";
import Somar from "./src/Components/Somar"
import Estilo from "./src/Components/estilo"

export default function App(){
  return(
    <SafeAreaView style={style.corpo}>
      <Text style={Estilo.textoMaior}>02/03/2026 - Segunda-Feira</Text>
      <PrimeiroComp/>
      <Somar priNum={10} segNum={30}/>
      <Somar priNum={50} segNum={30}/>
      <SegundaFuncao/>
    </SafeAreaView>
   
  )
}

const style = StyleSheet.create({
  corpo:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  }
})