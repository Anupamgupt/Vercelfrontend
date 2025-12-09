import { BsCheck2Circle } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProposalByRfp } from "../store/ProposalSlice";
import { useParams } from "react-router-dom";
import NoResults from "../components/NoResults";
import AIresult from "../components/AIresult";
import { fetchRfpById } from "../store/RfpSlice";

function AiRecommendation() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { proposal, totalPropasal, proposalStatus } = useSelector(
    (state) => state.proposal
  );
  useEffect(() => {
    dispatch(fetchProposalByRfp(id));
    if (Object.keys(proposal).length === 0) {
      dispatch(fetchRfpById(id))
    }
  }, [dispatch]);
  
  if (Object.keys(proposal).length === 0) {
    return (
      <div className="pt-4 w-[90%] m-auto">
        <NoResults message={"No Proposals for the Given Rfp"} />
      </div>
    );
  }
  return (
    <div className="w-full  py-4 flex items-center justify-center">
      <div className="flex  flex-col gap-4  w-[90%]">
        <h1 className="text-xl font-bold text-left">
          AI Insights & Recommendation
        </h1>
        <div className="  bg-white border border-gray-200 p-4 rounded-sm flex flex-wrap-reverse sm:flex-nowrap ">
          <div className="flex-5 flex-col p-2">
            <p className="flex items-center text-green-500 gap-1 text-sm ">
              <BsCheck2Circle /> AI Recommended
            </p>
            <h1 className="font-bold mt-3">{proposal.vendorName}</h1>
            <p className="text-gray-500 text-sm mt-2 font-light pr-5">
              {proposal.aiRationale}
            </p>
          </div>
          <div className="bg-[#f6f7f8] p-4 flex-1 flex flex-col gap-1 h-fit">
            <p className="text-gray-500 text-sm">Overall Score</p>
            <p className="text-gray-500">
              <span className="text-2xl text-black font-bold">
                {proposal.aiScore}
              </span>
              /10
            </p>
            <div className="h-1 bg-gray-400 rounded-full mt-2 ">
              <div className={`h-1 bg-green-400 rounded-full w-[${proposal.aiScore * 10}%]`}></div>
            </div>
          </div>
        </div>
        <div className="w-full overflow-x-auto p-4 bg-white border border-gray-200 rounded-sm mt-4">
          <table className="w-full min-w-[800px] text-left border">
            <thead>
              <tr className="border border-gray-200 bg-[#f6f7f8] ">
                <th className="p-4 text-sm font-bold text-gray-800 ">
                  Vendors
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 ">
                  Total Cost
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 ">
                  Delivery Timeline
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 ">
                  Warranty period
                </th>
                <th className="p-4 text-sm font-bold text-gray-800 ">
                  Overall Score
                </th>
              </tr>
            </thead>
            <tbody>
              {totalPropasal?.map((item) => (
                <tr className="border border-gray-200 bg-white " key={item._id}>
                  <td className="p-4 text-sm font-semibold text-gray-800 ">
                    {item.vendorName}
                  </td>
                  <td className="p-4 text-sm font-semibold text-gray-800 ">
                    {item.parsed.totalCost}
                  </td>
                  <td className="p-4 text-sm font-semibold text-gray-800 ">
                    {item.parsed.deliveryTimelineWeeks}
                  </td>
                  <td className="p-4 text-sm font-semibold text-gray-800 ">
                    {item.parsed.warrantyPeriodDays} days
                  </td>
                  <td className="p-4 text-sm font-semibold text-gray-800 ">
                    {item.aiScore}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <AIresult text={"The Rfp given by you"}/>
        </div>
      </div>
    </div>
  );
}

export default AiRecommendation;
