import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import { updateProfile } from "firebase/auth";

const Signup = () => {
  const [errMsg, setErrMsg] = useState("");
  const { registerUser } = useContext(AuthContext);

  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from?.pathname || "/home";

  const handleSignup = (e) => {
    e.preventDefault();
    const fo = e.target;
    const name = fo.name.value;
    const email = fo.email.value;
    const password = fo.password.value;
    const ConfirmPassword = fo.ConfirmPassword.value;

    console.log(email, password, ConfirmPassword);

    if (password !== ConfirmPassword) {
      setErrMsg("Plase provide a valid email and pasword~~!!");
    } else {
      setErrMsg(" ");
      registerUser(email, password)
        .then((curr) => {
          updateProfile(curr.user, {
            displayName: name,
          });
        })
        .then(() => {
          alert("Account Create Sucessfully!!!");
          navigate(from, { replace: true });
        })
        .catch((error) => {
          console.log(error.message);

          alert(`${error.message}`);
        });
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-linear-to-br from-indigo-900 to-purple-700">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-lg w-96 text-center border border-white/20">
        {/* Title */}
        <h2 className="text-3xl font-bold text-white mb-6">Create Account</h2>

        {/* Username */}
        <form onSubmit={handleSignup}>
          <input
            type="text"
            name="name"
            required
            id="name"
            placeholder="Enter Username"
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white focus:outline-none placeholder-gray-300"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            id="userEmail"
            required
            placeholder="Enter Email"
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white focus:outline-none placeholder-gray-300"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            id="password"
            required
            placeholder="Enter Password"
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white focus:outline-none placeholder-gray-300"
          />

          {/* Confirm Password */}
          <input
            type="password"
            name="ConfirmPassword"
            id="ConfirmPassword"
            required
            placeholder="Confirm Password"
            className="w-full mb-6 p-3 rounded-lg bg-white/20 text-white focus:outline-none placeholder-gray-300"
          />

          <div>
            {errMsg && <div className="text-red-500 p-2">{errMsg}</div>}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
