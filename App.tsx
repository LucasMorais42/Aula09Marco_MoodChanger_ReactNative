import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity, Button} from 'react-native';
import chicoHappy from './assets/chico-happy.jpg';
import chicoSad from './assets/chico-sad.jpg';
import { useState } from 'react';

export default function App() {

  //cria um objeto, isso se chama array destructuring
  //Basicamente cria um useState com um atributo isHappy e um metodo setIsHappy
  const [isHappy, setIsHappy] = useState(true);
  const [count, setCount] = useState(0);


  const handleMood = () =>{
    setIsHappy(prev=> !prev);
    setCount(prev => prev+1)
  }

  const resetCount = () =>{
      setCount(0)
  }

  return (
    <View style={[styles.container, {backgroundColor: isHappy? 'red': 'blue'}]}>
      {/*<Text>Open up App.tsx to start working on your app!</Text>*/}
      
      <TouchableOpacity onPress={handleMood}> 
        <Image
          source = {isHappy? chicoHappy: chicoSad} 
          style={{width: isHappy? 400: 200, height: isHappy? 400: 200, borderColor: isHappy? 'blue':'yellow', borderWidth: 10}}
        />
       </TouchableOpacity>
       <Text 
            style={{fontSize:40, marginVertical: 30}}>
            {isHappy? "Sou feliz, ebaaa":"Somos tristes"}
        </Text>

        <Text
            style={{fontSize: 100}}>
              {isHappy? '😊': '😭'}

        </Text>

    
       <Button 
            title = {isHappy? "Deixá-lo triste": "Deixá-lo Feliz"} 
            onPress={handleMood}>
        </Button>


       <Text style={{fontSize: 30}}>
            {count>10?"Ei! Vai com calma": count}
       </Text>

        <Button title='Resetar contagem'
          onPress={resetCount}>
        </Button>

       

        <Text style={{fontSize: 30}}>
          {isHappy? "Ei! Você está feliz demaize":""}
        </Text>

      <StatusBar style="auto" />
    </View>
  );  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
