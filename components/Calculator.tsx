import {
    addDot,
    clearMemomy,
    clickOnOperation,
    multiplyMinusOne,
    removeNumber,
    store,
} from "@/states/calculatorState";
import React from "react";
import { DimensionValue, StyleSheet, View } from "react-native";
import { Provider } from "react-redux";
import { CustomButton } from "./CustomButton";
import { Display } from "./Display";

export function Cacluclator() {
  const elementsOpp = [
    { text: "C", operation: clearMemomy },
    { text: "←", operation: removeNumber },
    { text: "+/-", operation: multiplyMinusOne },
    { text: "÷" },
    { text: 7 },
    { text: 8 },
    { text: 9 },
    { text: "x" },
    { text: 4 },
    { text: 5 },
    { text: 6 },
    { text: "-" },
    { text: 1 },
    { text: 2 },
    { text: 3 },
    { text: "+" },
    { text: 0, widthIn: "50%" as DimensionValue },
    { text: ".", operation: addDot },
    { text: "=" },
  ];
  return (
    <Provider store={store}>
      <View style={styles.container}>
        <Display></Display>
        <View style={styles.buttonGrid}>
          {elementsOpp.map((el) => (
            <CustomButton
              key={el.text}
              title={el.text.toString()}
              widthIn={el.widthIn ? el.widthIn : ("25%" as DimensionValue)}
              color={
                typeof el.text === "number" || el.text === "."
                  ? "#9c8c9ed2"
                  : "pink"
              }
              operation={
                el.operation
                  ? el.operation
                  : typeof el.text === "string" && el.text !== "."
                  ? clickOnOperation
                  : el.operation
              }
            />
          ))}
        </View>
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
    flexDirection: "column",
    flexWrap: "wrap",
    width: "95%",
    height: "95%",
    borderRadius: "10%",
    backgroundColor: "#d3d3d3d9",
    overflow: "hidden",
  },
  buttonGrid: {
    justifyContent: "flex-start",
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    flex: 10,
  },
});

export default styles;
