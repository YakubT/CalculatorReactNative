import { configureStore, createSlice } from "@reduxjs/toolkit";

const resultSlice = createSlice({
  name: "result",
  initialState: {
    inputValue: "0",
    operationType: "inputing",
    memory: 0,
    previousOpp: "+",
  },
  reducers: {
    clickOnNumber: (state, action) => {
      if (state.operationType === "inputing") {
        state.inputValue = (
          parseInt(state.inputValue) * 10 +
          parseInt(action.payload)
        ).toString();
      } else {
        if (state.operationType === "afterOperation") {
          state.inputValue = action.payload;
          state.operationType = "inputing";
        } else if (state.operationType === ".") {
          state.inputValue = state.inputValue + action.payload.toString();
        }
      }
    },
    clickOnOperation: (state, action) => {
      if (state.previousOpp !== "=") {
        state.memory = eval(
          `${state.memory} ${
            state.previousOpp === "x"
              ? "*"
              : state.previousOpp === "÷"
              ? "/"
              : state.previousOpp
          } ${state.inputValue}`
        );
      }

      state.inputValue = state.memory.toString();
      state.previousOpp = action.payload;
      state.operationType = "afterOperation";
    },
    removeNumber: (state, action) => {
      if (state.operationType === "inputing") {
        state.inputValue = Math.floor(
          parseFloat(state.inputValue) / 10
        ).toString();
      }
    },
    addDot: (state) => {
      if (state.operationType === "inputing") {
        state.inputValue = state.inputValue + ".";
      }
      state.operationType = ".";
    },
    multiplyMinusOne: (state) => {
      state.inputValue = (parseFloat(state.inputValue) * -1).toString();
    },
    clearMemomy: (state) => {
      state.inputValue = "0";
      state.operationType = "inputing";
      state.memory = 0;
      state.previousOpp = "+";
    },
  },
});

export const {
  clickOnNumber,
  removeNumber,
  clickOnOperation,
  addDot,
  multiplyMinusOne,
  clearMemomy,
} = resultSlice.actions;

export const store = configureStore({
  reducer: { calc: resultSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
