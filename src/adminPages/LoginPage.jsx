import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { api } from "../lib/api";

// Local placeholder image
import placeholderBg from "../assets/images/background.png";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [bgLoaded, setBgLoaded] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/login", { email, password });

      login({
        username: data.username || "",
        name: data.name || "",
        role: String(data.role || "editor").toLowerCase(),
        email: data.email || "",
      });

      if (data.role === "admin") navigate("/admin");
      else if (data.role === "editor") navigate("/editor");
      else navigate("/unauthorized");
    } catch (err) {
      console.error("Login error:", err);
      setError(err?.response?.data?.message || err.message || "Login failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative transition-all duration-700"
      style={{
        backgroundImage: `url(${bgLoaded
          ? "https://res.cloudinary.com/dfihqb4rz/image/upload/v1760018365/Page_4_and_5_Background_vnhijm.png"
          : placeholderBg
        })`,
      }}
    >
      {/* Preload Cloudinary background image */}
      <img
        src="https://res.cloudinary.com/dfihqb4rz/image/upload/v1760018365/Page_4_and_5_Background_vnhijm.png"
        alt="Kuma Background"
        onLoad={() => setBgLoaded(true)}
        className="hidden"
      />

      <form
        onSubmit={handleSubmit}
        className="bg-white/95 backdrop-blur-sm p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-200 z-10"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-[#9b9324]">
          Kuma Admin Login
        </h1>

        {error && (
          <p className="text-red-500 text-center font-semibold mb-4">
            {error}
          </p>
        )}

        <div className="mb-4">
          <label className="block mb-2 font-semibold text-[#9b9324]">
            Email
          </label>
          <input
            type="email"
            className="w-full p-3 rounded-lg bg-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-[#11dfdf]"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold text-[#9b9324]">
            Password
          </label>
          <input
            type="password"
            className="w-full p-3 rounded-lg bg-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-[#11dfdf]"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#a39d3e] text-white font-bold py-3 rounded-lg hover:bg-[#9b9324] transition-all shadow-md"
        >
          Log In
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
