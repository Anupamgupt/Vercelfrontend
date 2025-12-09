import { useEffect } from "react";
import AIresult from "../components/AIresult"
import VendorSelection from "../components/VendorSelection"
import { FaArrowRightLong } from "react-icons/fa6"; 
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchRfpById, updateRfpVendorAndSendEmail } from "../store/RfpSlice";

function YourRfp() {
  const dispatch=useDispatch();
  const {id}=useParams(); 
  const vendorInRfp=useSelector((state)=>state.rfp.vendorinRfp)
  const navigate=useNavigate();
  
  const handleClick=(e)=>{
    e.preventDefault();
    dispatch(updateRfpVendorAndSendEmail(id,{vendors:vendorInRfp}))
    navigate("/dashboard")
  }
  useEffect(()=>{
    dispatch(fetchRfpById(id))
    
  },[dispatch])
  return (
    <div className="flex gap-4  w-[90%]  justify-center m-auto pt-4 flex-wrap pb-4 sm:flex-nowrap">
        <div className="flex-3 min-w-[300px]">
            <AIresult/>
        </div>
        <div className="flex-1 flex flex-col-reverse items-end gap-2 sm:flex-col ">
            <button className="bg-[#137fec] py-2 px-3 text-amber-50 rounded-sm text-sm  flex items-center cursor-pointer gap-2 w-full sm:w-fit" onClick={handleClick}>Send RFP  <FaArrowRightLong /></button>
            <VendorSelection />
        </div>
    </div>
  )
}

export default YourRfp
