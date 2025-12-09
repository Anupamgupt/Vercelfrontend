import { useSelector } from "react-redux";
import Loader from "./Loader";

function AIresult({text}) {
  const rfp = useSelector((state) => state.rfp.rfp);
  const rfpStatusWhenAdding = useSelector(
    (state) => state.rfp.rfpStatusWhenAdding
  );
  return (
    <div className="w-full  flex flex-col gap-4 pb-4">
      <h1 className="font-bold text-xl ">{text ? text:"AI- Generated Outline" }</h1>
      <div className="p-4 bg-white rounded-sm border border-gray-200 ">
        <h1 className="text-md font-bold">Project Title</h1>
        {rfpStatusWhenAdding === "idle" ? (
          <p className="mt-2 text-sm text-gray-700">{rfp.title}</p>
        ) : (
          <Loader />
        )}
      </div>
      <div className="p-4 bg-white rounded-sm border  border-gray-200 ">
        <h1 className="text-md font-bold">Project Features</h1>
        {rfpStatusWhenAdding === "idle" ? (
          <ul className="pl-4">
            {rfp.features &&
              rfp.features.map((feature, index) => (
                <li key={index} className="list-disc">
                  <p className="mt-2 text-sm text-gray-700">{feature}</p>
                </li>
              ))}
          </ul>
        ) : (
          <Loader />
        )}
      </div>
      <div className="flex gap-4">
        <div className="p-4 bg-white rounded-sm border  border-gray-200 w-[50%] ">
          <h1 className="text-md font-bold">Project Budget</h1>
          {rfpStatusWhenAdding === "idle" ? (
          <p className="mt-2 text-sm text-gray-700 flex-wrap ">
            {rfp.budget ? rfp.budget : "No Budget allocated"}
          </p>
          ):( 
          <Loader />
        )}
        </div>
        <div className="p-4 bg-white rounded-sm border  border-gray-200 w-[50%] ">
          <h1 className="text-md font-bold">Project Timeline in weeks</h1>
          {rfpStatusWhenAdding === "idle" ? (
          <p className="mt-2 text-sm text-gray-700">
            {rfp.timeline_weeks} Weeks
          </p>
          ):(<Loader />)}
        </div>
      </div>
      <div className="p-4 bg-white rounded-sm border  border-gray-200 ">
        <h1 className="text-md font-bold">Project Overview</h1>
        {rfpStatusWhenAdding === "idle" ? (
        <p className="mt-2 text-sm text-gray-700">{rfp.project_overview}</p>
        ):(<Loader />)}
      </div>
    </div>
  );
}

export default AIresult;
