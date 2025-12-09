import { IoIosWarning } from "react-icons/io";
import { MdError } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import { useEffect, useState } from "react";

function Error({ Status, Message, show }) {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     if (show) {
//       setVisible(true);
//       setTimeout(() => setVisible(false), 3000); // auto-hide after 3 sec
//     }
//   }, [show]);

  return (
    <div
      className={`
        flex gap-2 bg-white w-fit p-4 shadow items-center 
        rounded-md fixed top-20 
        
        transition-all duration-500 ease-out
        translate-x-[1000px]

         "translate-x-[-1000px] opacity-100" : "translate-x-[-1000px] opacity-0"}
      `}
    >
      {/* ICONS */}
      {Status === "Success" && <FaCheckCircle color="green" size={20} />}
      {Status === "Warning" && <IoIosWarning color="orange" size={20} />}
      {Status === "Error" && <MdError color="red" size={20} />}

      {/* MESSAGE */}
      <p className="font-medium text-gray-800">{Message}hello i am her</p>
    </div>
  );
}

export default Error;
