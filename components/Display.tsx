import { RootState } from "@/states/calculatorState";
import { Dimensions, Text, View } from "react-native";
import { useSelector } from "react-redux";

const { width } = Dimensions.get("window");

export function Display() {
  const value = useSelector((state: RootState) => state.calc.inputValue);
  return (
    <View
      style={{
        backgroundColor: "#ffffffff",
        flex: 1,
        width: "100%",
        justifyContent: "center",
        alignItems: "flex-end",
        paddingRight: "5%",
      }}
    >
      <Text style={{ fontSize: width * 0.14, color: "black" }}>{value}</Text>
    </View>
  );
}
