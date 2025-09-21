import { Cacluclator } from "@/components/Calculator";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      style={{
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Cacluclator />
    </SafeAreaView>
  );
}
