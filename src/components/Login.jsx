import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import { useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  const { login, googleLogin } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [errMsg, setErrMsg] = useState("");

  const Form = location?.state?.form?.pathname || "/home";
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

    login(email, password)
      .then((result) => {
        alert("userLogin sucess..");
        navigate(Form, { replace: true });
      })
      .catch((error) => {
        const err = error.message;
        setErrMsg("Please provide valid Email & password");
      });
  };

  const handleRegister = () => {
    googleLogin(() => {
      navigate(Form, { replace: true });
    }).catch((error) => {
      const err = error.message;
      console.log(err);
    });
  };
  return (
    <div className="flex justify-center items-center h-screen bg-linear-to-br from-gray-900 to-gray-700">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-lg w-96 text-center border border-white/20">
        {/* Title */}
        <h2 className="text-3xl font-bold text-white mb-6">Login</h2>

        {/* Email Input */}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="Enter Email"
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white focus:outline-none placeholder-gray-300"
          />

          {/* Password Input */}
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="Enter Password"
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white focus:outline-none placeholder-gray-300"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-all"
          >
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="grow h-px bg-gray-300"></div>
            <span className="mx-2 text-gray-300">Or</span>
            <div className="grow h-px bg-gray-300"></div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-5 mt-4 text-white text-2xl">
            <button onClick={handleRegister}>
              <img src="https://img.icons8.com/?size=100&id=okYCvWotC0uX&format=png&color=000000" />
            </button>
            <i className="fa-brands fa-facebook hover:text-blue-600 cursor-pointer transition"></i>
            <i className="fa-brands fa-instagram hover:text-pink-500 cursor-pointer transition"></i>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
