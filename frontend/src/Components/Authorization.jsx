import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Authorization = ({ setToken, setRole }) => {
  const [username, SetUsername] = useState("");
  const [password, SetPassword] = useState("");
  const [isLogin, SetIsLogin] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async () => {
    try {
      let endpoint = "";

      if (isLogin) {
        endpoint = username === "admin1" ? "adminLogin" : "login";
      } else {
        endpoint = "register";
      }

      const res = await axios.post(`http://localhost:3002/router/${endpoint}`, {
        username,
        password,
      });

      if (res.data.token) {
        // Save token + role in state & localStorage
        setToken(res.data.token);
        setRole(res.data.role);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        // Redirect based on role
        if (res.data.role === "admin") {
          navigate("/admindash");
        } else {
          navigate(from, { replace: true });
        }
      }

      alert(res.data.message || "Success");
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-1/2 flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-400 to-red-400">
        <div className="bg-white/90 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            {isLogin ? "Login" : "Create Account"}
          </h2>

          <input
            type="text"
            value={username}
            onChange={(e) => SetUsername(e.target.value)}
            placeholder="Username"
            className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => SetPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 mb-6 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold text-lg shadow-lg hover:opacity-90 transition duration-300"
          >
            {isLogin ? "Login" : "Register"}
          </button>

          <p className="text-center text-gray-600 mt-6">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => SetIsLogin(!isLogin)}
              className="text-purple-600 font-semibold hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>

      <div className="w-1/2 hidden md:flex items-center justify-center bg-gray-100">
        <img
          src="yummy.jpg"
          alt="Auth Illustration"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Authorization;
