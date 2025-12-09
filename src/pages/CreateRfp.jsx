import { SiGooglegemini } from "react-icons/si";
import { useRef } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRfp } from "../store/RfpSlice";
import { Link } from "react-router-dom";
import AIresult from "../components/AIresult";
import NoResults from "../components/NoResults";

function CreateRfp() {
  const dispatch = useDispatch();
  const resultRef = useRef(null);
  const rfp = useSelector((state) => state.rfp.rfp);
  

  const [paragraph, setParagraph] = useState("");
  const [error, setError] = useState("");

  const hasRfp = rfp && Object.keys(rfp).length > 0;

  const validateInput = () => {
    if (!paragraph.trim()) {
      setError("Description cannot be empty.");
      return false;
    }

    if (paragraph.trim().length < 20) {
      setError("Description must be at least 20 characters.");
      return false;
    }

    if (paragraph.trim().split(" ").length < 4) {
      setError("Please provide more details (minimum 4 words).");
      return false;
    }

    setError("");
    return true;
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (!validateInput()) return;
    dispatch(addRfp({ paragraph:paragraph }));
    setParagraph("");
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  const message= useSelector((state) => state.rfp.rfpMessage);

  return (
    <div className="mt-4 flex flex-col items-center pb-4">
      {/* FORM */}
      <form className="w-[90%] flex flex-col">
        <div className="w-full bg-white p-5 rounded-md border border-gray-200">
          <p>
            <span className="text-gray-600">RFP / </span>Create New RFP
          </p>

          <h1 className="mt-4 text-xl font-bold sm:text-3xl">Describe your Procurement Need</h1>
          <h3 className="text-gray-600 pt-1">
            Let our AI help you get started. Describe your needs in your own words.
          </h3>

          <textarea
            className="w-full mt-4 border border-gray-200 outline-0 p-4 bg-[#f6f7f8] resize-none rounded-md h-45"
            placeholder="Describe your project, requirements, deliverables, and timelines..."
            value={paragraph}
            onChange={(e) => {
              setParagraph(e.target.value);
              if (error) setError("");
            }}
          />

          {/* Inline Error Message */}
          {error && (
            <p className="text-red-600 text-sm mt-2 font-medium">{error}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="w-full mt-4 flex items-center justify-center">
          <button
            onClick={handleClick}
            disabled={!paragraph.trim()}
            className={`py-2 px-3 text-amber-50 rounded-sm text-sm flex items-center gap-1 cursor-pointer ${
              paragraph.trim()
                ? "bg-[#137fec] hover:bg-[#0f6fc9]"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            <SiGooglegemini size={16} />
            Generate RFP Outline
          </button>
        </div>
      </form>
      <div className="w-[90%] mt-4" ref={resultRef}>
        {hasRfp ? <AIresult /> : <NoResults message={message}/>}
      </div>
      <div className="flex justify-between w-[90%] mt-4">
        <button
          onClick={() => setParagraph("")}
          className="bg-gray-300 py-2 px-3 rounded-sm text-sm cursor-pointer"
        >
          Try again
        </button>

        {hasRfp && (
          <Link to={`/your-rfp/${rfp._id}`}>
            <button className="bg-[#137fec] py-2 px-3 text-amber-50 rounded-sm text-sm flex items-center gap-1 cursor-pointer hover:bg-[#0f6fc9]">
              Save and Continue <FaArrowRightLong />
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default CreateRfp;
