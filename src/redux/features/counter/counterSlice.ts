import { createSlice } from "@reduxjs/toolkit";

// interface ICounterState {
//   value: number;
//   name: string;
// }

// const initialState: ICounterState = {
//   value: 0,
//   name: "Louis",
// };

const initialState = { value: 0, name: "Louis" };

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.name = "Increasing ";
    },
    decrement: (state) => {
      state.value -= 1;
      state.name = "Decreasing";
    },

    reset: () => initialState, // ← RESET FIX
  },
});

export const { increment, decrement, reset } = counterSlice.actions;

export default counterSlice.reducer;
