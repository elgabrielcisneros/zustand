import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import "./global.css";
import Circle from "./components/common/Circle";
import Timer from "./components/common/Timer";

export default function App() {
  return (
    <View className="bg-[#464899] flex-1 items-center justify-center">
      <StatusBar style="light" />
      <Circle />
      <Timer />
    </View>
  );
}
