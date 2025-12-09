import { FaPlus } from "react-icons/fa6";
import { AiOutlineSearch } from "react-icons/ai";
import Addvendor from "../components/Addvendor";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchVendors, STATUSES } from "../store/VendorSlice";
import Loader from "../components/Loader";

function Vendors() {
  const [add, setAdd] = useState(false);

  const dispatch = useDispatch();
  const { vendors, status } = useSelector((state) => state.vendor);

  useEffect(() => {
    if (vendors.length === 0) {
      dispatch(fetchVendors());
    }
  }, [dispatch, vendors.length]);

  return (
    <div className="w-full flex flex-col justify-center items-center py-4">
      <div className="w-[90%] flex flex-col gap-4">
        {/* Header */}
        <div className="flex justify-between items-center gap-4">
          <div className="flex-1 sm:flex-3">
            <h1 className="text-xl font-bold">Vendor Management</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage and evaluate your vendors effectively.
            </p>
          </div>

          <button
            className="bg-[#137fec] py-2 px-3 text-white rounded-sm text-sm flex items-center cursor-pointer gap-2 sm:"
            onClick={() => setAdd(!add)}
          >
            <FaPlus />
            Add New Vendor
          </button>
        </div>

        {/* Add Vendor Modal */}
        {add && <Addvendor />}

        {/* Search Bar */}
        {/* <div className="border w-[50%] bg-white border-gray-300 rounded-md flex items-center pl-2">
          <AiOutlineSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search Vendors..."
            className="w-full text-sm p-2 pl-1 outline-0"
          />
        </div> */}

        {/* Table */}
        <div className="w-full overflow-x-auto p-4 bg-white border border-gray-200 rounded-sm mt-4">
          {status === STATUSES.LOADING && (<div className="w-full flex items-center justify-center">
            <Loader className="m-auto h-40"/>
          </div>)}
          {status === STATUSES.ERROR && (
            <p className="text-red-500">Error fetching vendors</p>
          )}

          {status === STATUSES.IDLE && (
            <table className="w-full min-w-[800px] text-left border">
              <thead>
                <tr className="border border-gray-200 bg-[#f6f7f8]">
                  <th className="p-4 text-sm font-bold text-gray-800">
                    Vendors
                  </th>
                  <th className="p-4 text-sm font-bold text-gray-800">
                    Primary Contact
                  </th>
                  <th className="p-4 text-sm font-bold text-gray-800">Email</th>
                  <th className="p-4 text-sm font-bold text-gray-800">Phone</th>
                  <th className="p-4 text-sm font-bold text-gray-800">
                    Category
                  </th>
                </tr>
              </thead>

              <tbody>
                {vendors.map((vendor, index) => (
                  <tr
                    key={vendor._id}
                    className={`border border-gray-200 hover:bg-gray-100 ${
                      index % 2 === 1 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="p-4 text-sm font-semibold text-gray-800">
                      {vendor.name}
                    </td>
                    <td className="p-4 text-sm font-light text-gray-600">
                      {vendor.primaryContact}
                    </td>
                    <td className="p-4 text-sm font-light text-gray-600">
                      {vendor.email}
                    </td>
                    <td className="p-4 text-sm font-light text-gray-600">
                      {vendor.phone}
                    </td>
                    <td className="p-4 text-sm font-light text-gray-600">
                      {vendor.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Vendors;
