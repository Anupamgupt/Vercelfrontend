import {configureStore} from '@reduxjs/toolkit';
import VendorReducer from './VendorSlice';
import RfpReducer from './RfpSlice';
import AddVendorReducer from './addVendorSlice';
import ProposalReducer from './ProposalSlice'

export const store = configureStore({   
    reducer: {
        vendor: VendorReducer,
        rfp: RfpReducer,
        singleVendor: AddVendorReducer,
        proposal:ProposalReducer,
    },

}); 
export default store;

