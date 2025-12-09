import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    errorStatus:"",
    errorMessage:""
};
export const errorSlice = createSlice({
    name: "error",
    initialState,
    reducers: {
        setErrorStatus: (state, action) => {
            state.errorStatus = action.payload;
        },
        setErrorMessage: (state, action) => {
            state.errorMessage = action.payload;
        },
    },
});

export const { setErrorStatus, setErrorMessage } = errorSlice.actions;
export default errorSlice.reducer;