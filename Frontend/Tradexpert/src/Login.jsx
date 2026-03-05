// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './index.css';

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState('');
//   const [passWord, setPassWord] = useState('');
//   const [loading, setLoading] = useState(false);

//   async function handleLogin() {
//     if (!email || !passWord) {
//       alert("Please fill all fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await axios.post("http://localhost:4000/login", {
//         email,
//         passWord, // MUST MATCH BACKEND
//       });

//       localStorage.setItem("token", res.data.token);

//       alert("Login successful!");

//       navigate("/upload");

//     } catch (error) {
//       console.error("Login error:", error);

//       alert(error.response?.data?.msg || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center 
//     bg-gradient-to-br from-gray-100 to-gray-200 p-4">

//       <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl 
//       rounded-3xl p-8 border border-white/40 space-y-8 transition-all">

//         <div className="text-center space-y-1">
//           <h1 className="text-4xl font-bold text-gray-900">Tradexpert</h1>
//           <p className="text-gray-500">Login to continue</p>
//         </div>

//         <div className="space-y-5">

//           {/* Email */}
//           <div className="space-y-1">
//             <label className="font-medium text-gray-700">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white 
//               focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
//             />
//           </div>

//           {/* Password */}
//           <div className="space-y-1">
//             <label className="font-medium text-gray-700">Password</label>
//             <input
//               type="password"
//               value={passWord}
//               onChange={(e) => setPassWord(e.target.value)}
//               placeholder="Enter your password"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white 
//               focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
//             />
//           </div>

//           {/* Button */}
//       <Link to="/home">    <button
//             onClick={handleLogin}
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold 
//             hover:bg-blue-700 active:scale-95 shadow-md transition-all duration-300 
//             disabled:opacity-50"
//           >
//             {loading ? "Logging in..." : "Log in"}
//           </button>
//           </Link>
//           {/* Forgot password */}
//           <div className="text-right">
//             <Link to="/forget" className="text-blue-600 text-sm hover:underline">
//               Forgot password?
//             </Link>
//           </div>

//         </div>

//         {/* Footer */}
//         <div className="text-center text-gray-600">
//           Don’t have an account?
//           <Link to="/signup" className="text-blue-600 font-semibold ml-1 hover:underline">
//             Register
//           </Link>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [passWord, setPassWord] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !passWord) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:4000/login", {
        email,
        passWord,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful 🚀");
      navigate("/home");

    } catch (error) {
      alert(error.response?.data?.msg || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Tradexpert</h1>
        <p className="auth-subtitle">Login to continue trading</p>

        <input
          type="email"
          placeholder="Enter your email"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="auth-input"
          value={passWord}
          onChange={(e) => setPassWord(e.target.value)}
        />

        <button
          className="auth-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="auth-footer">
          Don’t have an account?{" "}
          <Link to="/signup" className="auth-link">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;