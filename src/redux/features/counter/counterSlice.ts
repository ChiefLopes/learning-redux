import { createSlice } from "@reduxjs/toolkit";


// interface ICounterState {
//   value: number;
//   name: string;
// }

// const initialState: ICounterState = {
//   value: 0,
//   name: "Louis",
// };



export const counterSlice = createSlice({
    name: "counter",
    initialState: {value: 0, name: "Louis"}, 
    reducers: {
        increment: (state) => {
            state.value += 1;
            state.name = "Peace";
        },
        decrement: (state) => {
            state.value -= 1;
            state.name = "Love";
        }
    }
})


export const { increment, decrement } = counterSlice.actions;

export default counterSlice.reducer;