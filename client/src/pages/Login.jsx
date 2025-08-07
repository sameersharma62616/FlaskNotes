import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, { email, password });
      localStorage.setItem("token", res.data.access_token);
      alert("Login successful");
      navigate("/notes");
    } catch (err) {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-pink-100 px-3">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-md border border-blue-100 shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-extrabold text-blue-400 text-center mb-2 tracking-tight drop-shadow-sm">Welcome Back</h2>
        <p className="text-gray-500 text-center mb-8 text-sm">Login to your NotesApp account</p>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-blue-700 mb-1">Email</label>
          <input
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-blue-50 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 font-medium transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="mb-7">
          <label className="block text-sm font-semibold text-blue-700 mb-1">Password</label>
          <input
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 bg-blue-50 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-gray-400 font-medium transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
        </div>
        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full bg-gradient-to-tr from-blue-500 to-pink-400 hover:from-blue-600 hover:to-pink-500 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition text-lg ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Loading..." : "Login"}
        </button>
        <p className="mt-5 text-sm text-center text-gray-500">
          if you have no account{" "}
          <span
            className="text-blue-600 hover:underline cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}