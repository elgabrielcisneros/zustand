import { StyleSheet, View } from "react-native";
import "./global.css";
import Circle from "./components/common/Circle";
import Time from "./components/common/Time";

export default function App() {
  return (
    <View style={styles.container}>
      <Circle />
      <Time/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#464899",
    alignItems: "center",
    justifyContent: "center",
  },
});
