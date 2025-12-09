import { FaPlus } from "react-icons/fa6";
import Card from "../components/Card";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { deleteRfp, fetchRfp, setNewRfp } from "../store/RfpSlice";
import { fetchVendors } from "../store/VendorSlice";
import { LuCircleMinus } from "react-icons/lu";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };
  const handleRfp = (rfp) => {
    navigate(`/your-rfp/${rfp._id}`);
  };

  const handleProposed = (id) => {
    navigate(`/ai-recommendation/${id}`);
  };
  const handleDeleteRfp = (id) => {
    dispatch(deleteRfp(id));
  };
  useEffect(() => {
    dispatch(fetchRfp());
    dispatch(fetchVendors());
  }, [dispatch]);
  const { vendors, status } = useSelector((state) => state.vendor);
  const { totalrfp, rfpStatus } = useSelector((state) => state.rfp);
  

  return (
    <div className="w-full flex flex-col justify-center items-center py-4">
      <div className="w-[90%] flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex-1 sm:flex-3">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">
              Welcome to your dashboard. Here you can manage your RFPs and
              vendors.
            </p>
          </div>

          <button
            className="bg-[#137fec] py-2 px-3 text-white rounded-sm text-sm flex items-center gap-2"
            onClick={handleClick}
          >
            <FaPlus /> Generate New RFP
          </button>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Card title="Total RFPs" value={totalrfp.length} className="flex-1" />
          <Link to="/vendors" className="flex-1">
          
          <Card title="Active Vendors" value={vendors.length} />
          </Link>
          <Card title="Pending RFPs" value={totalrfp.length - totalrfp.filter(r => r.proposals.length > 0).length } className="flex-1"/>
          <Card title="RFPs with proposals" value={totalrfp.filter(r => r.proposals.length > 0).length}className="flex-1" />
        </div>

        <div className="w-full overflow-x-auto p-4 bg-white border border-gray-200 rounded-sm mt-4">
          <table className="w-full min-w-[800px] text-left border table-fixed">
            <thead>
              <tr className="border border-gray-200 bg-[#f6f7f8] ">
                <th className="p-4 text-sm font-bold text-gray-800 w-2/5 border border-gray-200">
                  RFP Title
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 w-1/5 border border-gray-200">
                  Budget
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 w-1/5 border border-gray-200">
                  Timeline (weeks)
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 w-2/5 border border-gray-200">
                  Project Overview
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 w-1/5 border border-gray-200">
                  Status
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 w-1/5 border border-gray-200">
                  Delete RFP
                </th>
              </tr>
            </thead>

            <tbody>
              {totalrfp?.map((item) => (
                <tr
                  className="border border-gray-200 bg-white"
                  key={item._id}
                >
                  <td
                    className="p-4 text-sm text-gray-800 w-1/5 border border-gray-200 cursor-pointer hover:text-blue-500"
                    onClick={() => handleRfp(item)}
                  >
                    {item.title}
                  </td>

                  <td className="p-4 text-sm text-gray-600 w-1/5 border border-gray-200">
                    {item.budget}
                  </td>
                  <td className="p-4 text-sm text-gray-600 w-1/5 border border-gray-200">
                    {item.timeline_weeks}
                  </td>
                  <td className="p-4 text-sm text-gray-600 w-2/5 truncate border border-gray-200">
                    {item.project_overview}
                  </td>
                  <td
                    className="p-4 text-sm text-gray-600 w-1/5 border border-gray-200 cursor-pointer"
                    onClick={() => handleProposed(item._id)}
                  >
                    <span className="bg-green-700 p-2 text-white rounded-2xl ">
                      {item.proposals.length} Proposals
                    </span>
                  </td>
                  <td
                    className="p-4 text-sm text-gray-600 w-1/5 border border-gray-200 "
                    
                  >
                    <span className=" p-2 text-red rounded-2xl cursor-pointer" onClick={() => handleDeleteRfp(item._id)}>
                        <LuCircleMinus size={20} color="red"/>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
