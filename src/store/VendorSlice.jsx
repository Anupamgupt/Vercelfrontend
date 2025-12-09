import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_API_URL } from '../utils/apiConfig.js';

export const STATUSES = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  vendors: [],
  status: STATUSES.IDLE,
};

const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    setVendors(state, action) {
      state.vendors = action.payload;
    },
    pushVendors(state,action){
      state.vendors.push(action.payload);
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
  },
});

export const { setVendors, setStatus ,pushVendors} = vendorSlice.actions;
export default vendorSlice.reducer;

// ---------- Thunk (API call here) ---------------
export function fetchVendors() {
  return async function fetchVendorsThunk(dispatch) {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const response = await axios.get(`${BASE_API_URL}/api/vendor/`);
      dispatch(setVendors(response.data.reverse()));

      dispatch(setStatus(STATUSES.IDLE));
    } catch (err) {
      dispatch(setStatus(STATUSES.ERROR));
    }
  };
  
}
