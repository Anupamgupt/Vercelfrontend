import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_API_URL } from '../utils/apiConfig.js';

export const STATUSES = Object.freeze({
    IDLE:"idle",
    ERROR:"error",
    LOADING:"loading"
})

const initialState = {
    proposal:{},
    totalPropasal:[],
    proposalStatus:STATUSES.IDLE,
};
export const proposalSlice = createSlice({
    name: "proposal",
    initialState,
    reducers: {
      setProposal(state,action){
        state.totalPropasal=action.payload
      },
      setNewProposal(state,action){
        state.proposal=action.payload;
      },
      addNewProposal(state,action){
        state.proposal=action.payload;
        state.totalPropasal.push(action.payload);
      },
      setProposalStatus(state,action){
        state.proposalStatus=action.payload
      }
    },
});
export const {setProposal,setNewProposal,addNewProposal,setProposalStatus} = proposalSlice.actions;
export default proposalSlice.reducer;

export function fetchProposal() {
  return async function fetchProposalThunk(dispatch) {
    dispatch(setProposalStatus(STATUSES.LOADING));

    try {
      const response = await axios.get(`${BASE_API_URL}/api/proposal/`);
      const proposals = response.data;
      dispatch(setProposal(proposals));
      dispatch(setProposalStatus(STATUSES.IDLE));
    } catch (error) {
      dispatch(setProposalStatus(STATUSES.ERROR));
      console.log(error);
    }
  };
}
export function fetchProposalByRfp(id) {
  return async function fetchProposalByRfpThunk(dispatch) {
    dispatch(setProposalStatus(STATUSES.LOADING));

    try {
      const response = await axios.get(`${BASE_API_URL}/api/proposal/rfp/${id}`);
      const proposals = response.data;

      dispatch(setProposal(proposals));

      if (proposals.length > 0) {
        const highestAiScoreProposal = proposals.reduce((max, p) =>
          Number(p.aiScore) > Number(max.aiScore) ? p : max
        );
        dispatch(setNewProposal(highestAiScoreProposal));
      } else {
        dispatch(setNewProposal({}));
      }

      dispatch(setProposalStatus(STATUSES.IDLE));
    } catch (error) {
      dispatch(setProposalStatus(STATUSES.ERROR));
      console.log(error);
    }
  };
}



// export function fetchRfpById(id){
//     return async function fetchRfpByIdThunk(dispatch) {
//         // dispatch(setRfpStatus(STATUSES.LOADING));
//         // try{
//         //     const response=await axios.get(`/api/rfp/${id}`);
//         //     dispatch(setNewRfp(response.data));
//         //     dispatch(setRfpStatus(STATUSES.IDLE))
//         // }catch(error){
//         //     dispatch(setRfpStatus(STATUSES.ERROR))
//         //     console.log(error)
//         // }
        
//     }
// }


