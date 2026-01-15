import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const NotFoundScreen = () => {
  return (
    <>
      <Stack.Screen options={{ title: "Oops! page not found!" }} />
      <View style={style.container}>
        <Text style={style.text}>Page not found!</Text>
        <Link href="/" style={style.button}>
          Go back to home page
        </Link>
      </View>
    </>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: "#25292e",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 18,
  },
  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  },
});

export default NotFoundScreen;
