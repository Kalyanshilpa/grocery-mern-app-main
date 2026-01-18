import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-hot-toast";

const Auth = () => {
  const [state, setState] = useState("login"); // login | register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    setShowUserLogin,
    setUser,
    setIsSeller,
    loginRole,
    setLoginRole,
    axios,
    navigate,
  } = useAppContext();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint =
        loginRole === "admin"
          ? `/api/seller/${state}`
          : `/api/user/${state}`;

      const payload =
        state === "register" && loginRole === "user"
          ? { name, email, password }
          : { email, password };

      const { data } = await axios.post(endpoint, payload);

      if (data.success) {
        toast.success(data.message);

        if (loginRole === "admin") {
          setIsSeller(true);
          navigate("/seller");
        } else {
          setUser(data.user);
          navigate("/");
        }

        setShowUserLogin(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 text-gray-600"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 p-8 py-10 w-80 sm:w-[360px] rounded-lg shadow-xl border border-gray-200 bg-white"
      >
        {/* 🔹 Role Toggle */}
        <div className="flex gap-2 mb-2">
          <button
            type="button"
            onClick={() => setLoginRole("user")}
            className={`flex-1 py-2 rounded ${
              loginRole === "user"
                ? "bg-indigo-500 text-white"
                : "bg-gray-200"
            }`}
          >
            User
          </button>

          <button
            type="button"
            onClick={() => setLoginRole("admin")}
            className={`flex-1 py-2 rounded ${
              loginRole === "admin"
                ? "bg-gray-800 text-white"
                : "bg-gray-200"
            }`}
          >
            Admin
          </button>
        </div>

        {/* 🔹 Title */}
        <p className="text-2xl font-medium text-center">
          <span className="text-indigo-500">
            {loginRole === "admin" ? "Admin" : "User"}
          </span>{" "}
          {state === "login" ? "Login" : "Register"}
        </p>

        {/* 🔹 Name (Only User Register) */}
        {state === "register" && loginRole === "user" && (
          <div>
            <p>Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
              type="text"
              required
            />
          </div>
        )}

        {/* 🔹 Email */}
        <div>
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="email"
            required
          />
        </div>

        {/* 🔹 Password */}
        <div>
          <p>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="password"
            required
          />
        </div>

        {/* 🔹 Switch Login/Register (User only) */}
        {loginRole === "user" && (
          <p className="text-sm">
            {state === "login" ? (
              <>
                Create an account?{" "}
                <span
                  onClick={() => setState("register")}
                  className="text-indigo-500 cursor-pointer"
                >
                  click here
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span
                  onClick={() => setState("login")}
                  className="text-indigo-500 cursor-pointer"
                >
                  click here
                </span>
              </>
            )}
          </p>
        )}

        {/* 🔹 Submit */}
        <button className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md">
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Auth;
