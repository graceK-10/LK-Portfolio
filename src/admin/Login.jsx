import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/ContextProvider";
import { api } from "../lib/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Your backend should set an httpOnly cookie or return a JWT (see section 4)
      const { data } = await api.post("/login", { email, password });

      // Persist to context
      login({
        role: data.role,       // "admin" | "editor"
        email: data.email,
        name: data.name ?? "",
        username: data.username ?? "",
      });

      // Redirect by role
      if (data.role === "admin") navigate("/admin");
      else if (data.role === "editor") navigate("/editor");
      else navigate("/unauthorized");
    } catch (err) {
      setError(err?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-[#1A1C2C] p-10 rounded-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

        {error && <p className="text-red-500 text-center font-semibold mb-4">{error}</p>}

        <label className="block mb-1">Email</label>
        <input
          type="email"
          className="w-full p-3 mb-4 rounded bg-[#2A2D40] text-white focus:outline-none"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="block mb-1">Password</label>
        <input
          type="password"
          className="w-full p-3 mb-6 rounded bg-[#2A2D40] text-white focus:outline-none"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="w-full bg-[#11dfdf] text-black font-bold py-3 rounded hover:bg-[#0cbaba]">
          Log In
        </button>
      </form>
    </div>
  );
}
