import { AiFillProduct } from "react-icons/ai";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoHelpSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { useState, useEffect } from "react";
import { Link , useLocation} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setNewRfp } from "../../store/RfpSlice";

function Navbar() {
  const [active, setActive] = useState("Create RFP");
  const location = useLocation(); 
  const dispatch = useDispatch();
  const menuItems = [
    {
      name: "Create RFP",
      link: "/",
    },
    {
      name: "Vendors",
      link: "/vendors",
    },
    {
      name: "Dashboard",
      link: "/dashboard",
    },
  ];
  const rfp=useSelector((state)=>state.rfp.rfp)
  useEffect(() => {
  const current = menuItems.find(item => item.link === location.pathname);
    if (current) {
      setActive(current.name);
      if(current.name==="Create RFP"){
        dispatch(setNewRfp({}));
      }
    }else{
      setActive("Nothing")
    }

}, [location.pathname]);
  return (
    <nav className="bg-white/80 border-b sticky top-0  px-5 py-3 z-10 w-full backdrop-blur-sm border-gray-200">
      <div className="flex items-center justify-between ">
        <div className="flex items-center gap-2">
          <AiFillProduct className="font-bold " color="#137fec" />
          <h3 className="font-bold hidden sm:block">RFPAI</h3>
        </div>
        <div className="flex items-center gap-4 flex-1 ml-4 sm:flex-none">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.link}>
              <h3
                onClick={() => setActive(item.name)}
                className={`text-sm cursor-pointer transition-colors ease-in-out ${
                  active === item.name    
                    ? "text-[#2a90f7] "
                    : "text-gray-700 hover:text-[#2a90f7]"
                }`}
              >
                {item.name}
              </h3>
            </Link>
          ))}
        </div>
        <div className=" items-center gap-3 cursor-pointer hidden sm:flex">
          <IoIosNotificationsOutline
            size="25"
            className="bg-gray-200 rounded-full p-1 text-gray-600 "
          />
          <IoHelpSharp
            size="25"
            className="bg-gray-200 rounded-full p-1 text-gray-600 "
          />
          <CgProfile size="25" className=" rounded-full p-1 text-[#137fec] " />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
