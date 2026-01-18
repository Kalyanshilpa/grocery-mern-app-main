import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";
import React, { useState, useEffect } from "react";

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate, axios } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post("/api/seller/login", {
        email,
        password,
      });
      if (data.success) {
        setIsSeller(true);
        navigate("/seller");
        toast.success("Seller logged in successfully!");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    !isSeller && (
      <div className="fixed top-0 left-0 bottom-0 right-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 p-8 py-12 w-80 sm:w-[360px] rounded-xl shadow-2xl border border-gray-200 bg-white relative transition-all"
        >
          {/* Header */}
          <p className="text-2xl font-semibold m-auto flex items-center gap-2">
            <span className="text-indigo-500">Seller</span> Login
          </p>

          {/* Email Input */}
          <div className="w-full">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="Enter your email"
              className="border border-gray-300 rounded-lg w-full p-2 mt-2 outline-indigo-500 focus:ring-2 focus:ring-indigo-300 transition"
              type="email"
              required
            />
          </div>

          {/* Password Input */}
          <div className="w-full">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Enter your password"
              className="border border-gray-300 rounded-lg w-full p-2 mt-2 outline-indigo-500 focus:ring-2 focus:ring-indigo-300 transition"
              type="password"
              required
            />
          </div>

          {/* Login Button */}
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium w-full py-2 rounded-lg shadow-md hover:shadow-lg transition-all">
            Login
          </button>

          {/* Footer */}
          <p className="text-xs text-gray-500 text-center mt-3">
            Forgot your password?{" "}
            <span className="text-indigo-500 cursor-pointer hover:underline">
              Reset here
            </span>
          </p>
        </form>
      </div>
    )
  );
};

export default SellerLogin;
