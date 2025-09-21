import { clickOnNumber } from "@/states/calculatorState";
import {
  Dimensions,
  DimensionValue,
  Text,
  TouchableOpacity,
} from "react-native";
import { useDispatch } from "react-redux";
const { width } = Dimensions.get("window");

export function CustomButton({
  title,
  widthIn = "25%",
  color,
  operation = clickOnNumber,
}: {
  title: string;
  onPress?: () => void;
  flex?: number;
  widthIn?: DimensionValue;
  color?: string;
  operation?: Function;
}) {
  const dispatch = useDispatch();
  return (
    <TouchableOpacity
      onPress={() => dispatch(operation(title))}
      style={{
        width: widthIn,
        height: "20%",
        borderRadius: "10%",
        justifyContent: "center",
        alignItems: "center",
        borderColor: "black",
        borderWidth: 1,
        backgroundColor: color,
      }}
    >
      <Text style={{ fontSize: width * 0.1, color: "black" }}>{title}</Text>
    </TouchableOpacity>
  );
}
