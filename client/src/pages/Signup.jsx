import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    setLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/signup`, { email, password });
      alert("Signup successful");
      navigate("/login");
    } catch (err) {
      alert("Error: " + (err.response?.data?.msg || "Something went wrong"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-pink-100 px-3">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-md border border-blue-100 shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-extrabold text-blue-400 text-center mb-2 tracking-tight drop-shadow-sm">
          Create an Account
        </h2>
        <p className="text-gray-500 text-center mb-8 text-sm">
          Sign up to get started with NotesApp
        </p>
        <div className="mb-5">
          <label className="block text-sm font-semibold text-blue-700 mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-blue-50 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 placeholder-gray-400 font-medium transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="mb-7">
          <label className="block text-sm font-semibold text-blue-700 mb-1">Password</label>
          <input
            type="password"
            placeholder="Create a password"
            className="w-full px-4 py-3 bg-blue-50 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-gray-400 font-medium transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
        </div>
        <button
          onClick={handleSignup}
          disabled={loading}
          className={`w-full bg-gradient-to-tr from-green-500 to-blue-400 hover:from-green-600 hover:to-blue-500 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition text-lg ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Signing up..." : "Signup"}
        </button>
        <p className="mt-5 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <span
            className="text-blue-600 hover:underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}