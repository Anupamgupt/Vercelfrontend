import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { pushVendors, setStatus } from "./VendorSlice";
import { setrfpMessage } from "./RfpSlice";
import { BASE_API_URL } from '../utils/apiConfig.js';

export const STATUSES = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
}); 
const initialState = {
    vendors: {},
    status: STATUSES.IDLE,
};
const addVendorSlice = createSlice({
    name: "addVendor",
    initialState,
    reducers: {
        addVendor(state, action) {
            state.vendors = action.payload;
        },
        addStatus(state, action) {
            state.status = action.payload;
        }

    },
});
export const { addVendor, addStatus } = addVendorSlice.actions;
export default addVendorSlice.reducer;
// ---------- Thunk (API call here) ---------------
export function addNewVendor(vendorData) {
    return async function addVendorThunk(dispatch) {
        try {
            const response = await axios.post("${BASE_API_URL}/api/vendor/", vendorData);
            dispatch(addVendor(response.data));
            dispatch(pushVendors(response.data));
        } catch (err) {
            dispatch(setrfpMessage("Error adding new vendor"))
        }
    };
}
 