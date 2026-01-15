import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const App = () =>{
  return (
    <View
      style={style.container}
    >
      <Text style={style.text}>Home Screen</Text>
      <Link href='/about' style={style.button}>
      Go to About screen
      </Link>
    </View>
  );
}

const style = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#25292e'
  },
  text:{
    color:'white'
  },
  button:{
    fontSize:20,
    textDecorationLine:'underline',
    color:'#fff'
  }
})
export default App;