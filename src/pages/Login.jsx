//Import tools
import { useState } from "react"; // useState = remembers what user types
import { useNavigate } from "react-router-dom"; // useNavigate = move to another page
import logoImg from "../assets/logo.png";
import api from "../services/api";


//Create Login page
function Login() {
  const [email, setEmail] = useState(""); // remembers email typed
  const [password, setPassword] = useState(""); // remembers password typed
  const [error, setError] = useState(""); // error message
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  //const [forgotError, setForgotError] = useState("");
  const navigate = useNavigate(); // tool to change page

 {/* AFTER */}
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      //Calling the real login endpoint
      const data = await api.post("/v1/auths/login", {
        email,
        password,
      });

      console.log("Login success response:", data);

//Extract the actual JWT string from data.token.accessToken
const token =
  data.data?.token?.accessToken ||
  data.data?.accessToken ||
  data.token?.accessToken ||
  data.accessToken ||
  data.token;

//Format user details (combining firstName and lastName into name)
const rawUser = data.data?.user || data.user || {};
const fullName = [rawUser.firstName, rawUser.lastName].filter(Boolean).join(" ").trim();

const user = {
  ...rawUser,
  name: fullName || rawUser.email || "Palmer Mathias",
};

//Save to localStorage
if (token) {
  localStorage.setItem("authToken", token);
}
if (data.data?.token?.refreshToken) {
  localStorage.setItem("refreshToken", data.data.token.refreshToken);
}
localStorage.setItem("loggedInUser", JSON.stringify(user));

      //Move to the Dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      setError(err.message || "Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-[#eef0fa] to-[#dde1f5] flex flex-col items-center justify-center px-4 font-sans gap-2 pb-4">
      {/* TOP LOGO (wrapped around a clickable back-to-home button) */}
      <button
        onClick={() => navigate("/")}
        className="cursor-pointer bg-transparent border-0 p-0"
      >
        <img
          src={logoImg}
          alt="Bill Energy Logo"
          className="w-34 h-auto mt-1 mb-2"
        />
      </button>
      {/* ---------- WHITE CARD ---------- */}
      <div className="bg-white w-full max-w-112.5 max-h-123.5 rounded-2xl shadow-xl p-8">
        {/* Title: Welcome Back */}
        <h1 className="text-2xl font-bold mb-2 text-[#1b1f6e] text-center">
          Welcome Back
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 mb-6 text-[16px] text-center mt-1">
          Sign in to your account
        </p>

        {/* Form starts here */}
        <form
          onSubmit={handleLogin}
          className="mt-8 flex flex-col gap-2 space-y-2"
        >
          {/* Email Field */}
          <div>
            {/* Label above input */}
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Save what user types
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[15px] outline-none transition-all focus:ring-2 focus:ring-[#1b1f6e] focus:border-transparent placeholder:text-slate-400"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[14px] focus:ring-2 focus:ring-[#1b1f6e] focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              required
            />
          </div>

          {/* Show error if login fails */}
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Sign In Button */}
                    <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#1b1f6e] hover:bg-[#141856] text-white text-[16px] font-medium disabled:opacity-50 disabled:cursor-not-allowed px-20 py-2.5 rounded-lg mt-1 transition-colors"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Forgot Password? link below button */}
        <button
          type="button"
          onClick={() => setShowForgot(true)}
          className="block w-full text-[14px] text-center text-gray-600 hover:text-[#1b1f6e] mt-3 cursor-pointer"
        >
          Forgot Password?
        </button>
      </div>
      {/* Forgot Password Popup */}
      {showForgot && (
        <div
          onClick={() => setShowForgot(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-95 rounded-2xl shadow-xl mb-6 px-8 pb-6"
          >
            <h2 className="text-[20px] font-bold text-left text-[#1b1f6e] pt-8">
              Forgot Password
            </h2>

            <p className="text-[14px] text-left text-gray-600 mt-1 mb-5">
              Enter your email and we'll send you a reset link.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsSending(true);

                setTimeout(() => {
                  setIsSending(false);
                  setForgotSuccess(true);
                }, 1500);
              }}
            >
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => {
                  setForgotEmail(e.target.value);
                  setForgotSuccess(false);
                }}
                placeholder="you@example.com"
                required
                className="w-full h-10.5 text-sm px-4 rounded-lg shadow-sm border border-gray-300 focus:ring-2 focus:ring-[#1b1f6e] focus:border-transparent outline-none"
              />

              {forgotSuccess && (
                <div className="mt-4 rounded-lg bg-green-50 border border-green-100 px-4 py-3">
                  <p className="text-[13px] leading-5 text-green-700 text-left">
                    If an account with that email exists, a reset link has been
                    sent.
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgot(false);
                    setForgotSuccess(false);
                  }}
                  disabled={isSending}
                  className="flex-1 h-10 py-2 rounded-lg border border-gray-300 text-[14px] font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSending}
                  className="flex-1 h-10 py-2 rounded-lg bg-[#1b1f6e] text-[14px] font-medium text-white hover:bg-[#141856] disabled:opacity-70"
                >
                  {isSending ? "Sending..." : "Send Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
