import { createSlice } from "@reduxjs/toolkit";
import { BASE_API_URL } from '../utils/apiConfig.js';
import axios from "axios";

export const STATUSES = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  rfp: {},
  totalrfp: [],
  vendorinRfp: [],
  rfpStatusWhenAdding: STATUSES.IDLE,
  rfpStatus: STATUSES.IDLE,
  rfpMessage: "No RFP generated yet.",
};
export const rfpSlice = createSlice({
  name: "rfp",
  initialState,
  reducers: {
    setRfp(state, action) {
      state.totalrfp = action.payload;
    },
    setNewRfp(state, action) {
      state.rfp = action.payload;
    },
    addNewRfp(state, action) {
      state.rfp = action.payload;
      state.totalrfp.push(action.payload);
    },
    setRfpStatus(state, action) {
      state.rfpStatus = action.payload;
    },
    setVendorinRfp(state, action) {
      state.vendorinRfp = action.payload;
    },
    setrfpStatusWhenAdding(state, action) {
      state.rfpStatusWhenAdding = action.payload;
    },
    setrfpMessage(state, action) {
      state.rfpMessage = action.payload;
    },
    removeRfp(state, action) {
      state.totalrfp = state.totalrfp.filter(
        (item) => item._id !== action.payload
      );
    },
  },
});
export const {
  setRfp,
  setRfpStatus,
  addNewRfp,
  setNewRfp,
  setVendorinRfp,
  setrfpStatusWhenAdding,
  setrfpMessage,
  removeRfp,
} = rfpSlice.actions;
export default rfpSlice.reducer;

export function fetchRfp() {
  return async function fetchRfpThunk(dispatch) {
    dispatch(setRfpStatus(STATUSES.LOADING));
    try {
      const response = await axios.get(`${BASE_API_URL}/api/rfp`);
      dispatch(setRfp(response.data.reverse()));
      dispatch(setRfpStatus(STATUSES.IDLE));
    } catch (error) {
      dispatch(setRfpStatus(STATUSES.ERROR));
      dispatch(setrfpMessage("Error while fetching rfp"));
    }
  };
}

export function fetchRfpById(id) {
  return async function fetchRfpByIdThunk(dispatch) {
    dispatch(setrfpStatusWhenAdding(STATUSES.LOADING));
    try {
      const response = await axios.get(`${BASE_API_URL}/api/rfp/${id}`);
      dispatch(setNewRfp(response.data));
      dispatch(setrfpStatusWhenAdding(STATUSES.IDLE));
    } catch (error) {
      dispatch(setrfpStatusWhenAdding(STATUSES.ERROR));
      dispatch(setrfpMessage("Error while fetching rfp"));
    }
  };
}

export function addRfp(paragraph) {
  return async function addRfpThunk(dispatch) {
    dispatch(setrfpStatusWhenAdding(STATUSES.LOADING));
    try {
      const response = await axios.post(`${BASE_API_URL}/api/rfp/`, paragraph);

      dispatch(addNewRfp(response.data));
      dispatch(setrfpStatusWhenAdding(STATUSES.IDLE));
    } catch (err) {
      dispatch(setrfpStatusWhenAdding(STATUSES.ERROR));
      dispatch(setrfpMessage("Error while Creating rfp"));
    }
  };
}
export function updateRfpVendorAndSendEmail(id, vendors) {
  return async function updateRfpVendorAndSendEmailThunk(dispatch) {
    dispatch(setRfpStatus(STATUSES.LOADING));
    try {
      const response = await axios.put(
        `${BASE_API_URL}/api/rfp/update-vendors/${id}`,
        vendors
      );

      dispatch(addNewRfp(response.data));
      dispatch(setRfpStatus(STATUSES.IDLE));
    } catch (err) {
      dispatch(setRfpStatus(STATUSES.ERROR));
      dispatch(setrfpMessage("Error while sending rfp to vendors"));
    }
  };
}

export function deleteRfp(id) {
  return async function deleteRfpThunk(dispatch) {
    dispatch(setrfpStatusWhenAdding(STATUSES.LOADING));
    try {
      const response = await axios.delete(`${BASE_API_URL}/api/rfp/${id}`);
      dispatch(removeRfp(id)); // 🔥 remove from Redux store
      dispatch(setrfpStatusWhenAdding(STATUSES.IDLE));
    } catch (err) {
      dispatch(setrfpStatusWhenAdding(STATUSES.ERROR));
      dispatch(setrfpMessage("Error while deleting RFP"));
    }
  };
}
