import  { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNewVendor } from "../store/addVendorSlice";

function Addvendor() {
  const dispatch = useDispatch();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [primaryContact, setPrimaryContact] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState({});
  const message =useSelector((state)=>state.rfp.rfpMessage)
  // const status=useSelector((state)=>state.addVendor.status)
  // Validate Form
  const validate = () => {
    let tempErrors = {};

    if (!name.trim()) tempErrors.name = "Vendor name is required";
    if (!email.trim()) tempErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email))
      tempErrors.email = "Invalid email address";

    if (!primaryContact.trim())
      tempErrors.primaryContact = "Primary contact is required";

    if (!phone.trim()) tempErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/g.test(phone))
      tempErrors.phone = "Phone number must be 10 digits";

    if (!category.trim()) tempErrors.category = "Category is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleClick = (e) => {
    e.preventDefault();

    if (!validate()) return;

    dispatch(
      addNewVendor({
        name,
        email,
        primaryContact,
        phone,
        category,
      })
    );

    // Clear form after submit
    setName("");
    setEmail("");
    setPrimaryContact("");
    setPhone("");
    setCategory("");
    setErrors({});
  };

  return (
    <form className="bg-white p-4 flex flex-col gap-2 rounded-sm border border-gray-200">
      <h1 className="text-xl font-bold">Add New Vendor</h1>

      {/* Vendor Name */}
      <h1 className="text-sm">Vendor Name</h1>
      <input
        type="text"
        className="border border-gray-300 rounded-md p-1 text-sm outline-0 bg-gray-100"
        placeholder="Vendor Name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {errors.name && (
        <p className="text-xs text-red-500">{errors.name}</p>
      )}

      {/* Email */}
      <h1 className="text-sm">Vendor Email</h1>
      <input
        type="email"
        className="border border-gray-300 rounded-md p-1 text-sm outline-0 bg-gray-100"
        placeholder="vendor@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {errors.email && (
        <p className="text-xs text-red-500">{errors.email}</p>
      )}

      {/* Primary Contact */}
      <h1 className="text-sm">Primary Contact</h1>
      <input
        type="text"
        className="border border-gray-300 rounded-md p-1 text-sm outline-0 bg-gray-100"
        placeholder="POC Name"
        value={primaryContact}
        onChange={(e) => setPrimaryContact(e.target.value)}
      />
      {errors.primaryContact && (
        <p className="text-xs text-red-500">{errors.primaryContact}</p>
      )}

      {/* Phone */}
      <h1 className="text-sm">Phone</h1>
      <input
        type="text"
        className="border border-gray-300 rounded-md p-1 text-sm outline-0 bg-gray-100"
        placeholder="9876543210"
        value={phone}
        maxLength={10}
        onChange={(e) => setPhone(e.target.value)}
      />
      {errors.phone && (
        <p className="text-xs text-red-500">{errors.phone}</p>
      )}

      {/* Category */}
      <h1 className="text-sm">Category</h1>
      <input
        type="text"
        className="border border-gray-300 rounded-md p-1 text-sm outline-0 bg-gray-100"
        placeholder="Furniture / IT Services / Software"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      {errors.category && (
        <p className="text-xs text-red-500">{errors.category}</p>
      )}

      {/* Submit */}
      <button
        className="bg-[#137fec] py-2 px-3 text-amber-50 rounded-sm text-sm flex items-center cursor-pointer gap-1 w-fit mt-2"
        onClick={handleClick}
      >
        Add Vendor
      </button>
    </form>
  );
}

export default Addvendor;
