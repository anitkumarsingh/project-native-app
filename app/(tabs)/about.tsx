import { StyleSheet, Text, View } from "react-native";

const About = () => {
  return (
    <View style={style.container}>
      <Text style={style.text}>About Us Page</Text>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292e",
  },
  text: {
    color: "#fff",
    fontSize: 18,
  },
});

export default About;
