import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  sampleData: [],
};
export const sampleSlice = createSlice({
  name: "sample",
  initialState, 
    reducers: {
    setSampleData: (state, action) => {
      state.sampleData = action.payload;
    },
  },
});
export const { setSampleData } = sampleSlice.actions;
export default sampleSlice.reducer;
