import { useEffect, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { fetchVendors } from "../store/VendorSlice";
import { setVendorinRfp } from "../store/RfpSlice";

function VendorSelection() {
  const dispatch = useDispatch();

  const { rfp } = useSelector((state) => state.rfp);
  const { vendors } = useSelector((state) => state.vendor);

  const [selectedVendors, setSelectedVendors] = useState([]);

  // Load initial state from rfp
  useEffect(() => {
    setSelectedVendors(rfp?.vendors || []);
    dispatch(setVendorinRfp(rfp?.vendors || [])); 
  }, [rfp]);

  // Fetch vendors (if needed)
  useEffect(() => {
    dispatch(fetchVendors());
  }, [dispatch]);

  const handleSelectVendor = (vendorId) => {
    const updated = selectedVendors.includes(vendorId)
      ? selectedVendors.filter((id) => id !== vendorId)
      : [...selectedVendors, vendorId];

    setSelectedVendors(updated);
    dispatch(setVendorinRfp(updated));
  };

  return (
    <div className="bg-white border border-gray-200 p-4 rounded-sm w-full">
      <form className="flex flex-col gap-4">
        <h1>Select Vendors</h1>

        <div className="border outline-0 border-gray-300 rounded-md flex items-center ">
        </div>

        {vendors?.map((vendor) => (
          <div className="flex gap-2 items-center" key={vendor._id}>
            <input
              type="checkbox"
              checked={selectedVendors.includes(vendor._id)}
              onChange={() => handleSelectVendor(vendor._id)}
            />

            <div>
              <h1 className="text-sm">{vendor.name}</h1>
              <p className="text-gray-400 font-light text-[10px]">
                {vendor.category}
              </p>
            </div>
          </div>
        ))}
      </form>
    </div>
  );
}

export default VendorSelection;
