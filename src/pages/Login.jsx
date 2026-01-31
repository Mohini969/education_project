import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setFormError("");

    if (!validate()) {
      setFormError("Please fix the highlighted errors and try again.");
      return;
    }

    // Dummy success
    navigate("/setup");
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-40 left-20 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-bounce animate-ping"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white/30 rounded-full animate-ping" style={{animationDuration: '3s'}}></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-indigo-200/50 rounded-full animate-ping" style={{animationDuration: '2s', animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-purple-200/40 rounded-full animate-ping" style={{animationDuration: '4s'}}></div>
        <div className="absolute bottom-20 right-32 w-2 h-2 bg-pink-200/40 rounded-full animate-ping" style={{animationDuration: '2.5s', animationDelay: '0.5s'}}></div>
      </div>

      <div className="w-full max-w-md relative z-10 px-6 md:px-0 animate-float">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/30">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent tracking-tight mb-3 drop-shadow-lg">
            Welcome Back
          </h1>
          <p className="text-lg text-white/80 backdrop-blur-sm px-6 py-2 rounded-xl bg-white/10 border border-white/20 font-medium">
            Sign in to unlock your study plans
          </p>
        </div>

        {/* Glassmorphism Card */}
        <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-10 shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
          
          {/* Form-level error */}
          {formError && (
            <div className="mb-8 flex items-center gap-3 rounded-2xl border-2 border-red-400/50 bg-gradient-to-r from-red-500/20 to-pink-500/20 px-6 py-4 text-white backdrop-blur-md shadow-xl animate-pulse">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-ping"></div>
              <p className="font-medium">{formError}</p>
            </div>
          )}

          <form onSubmit={handleLogin} noValidate className="space-y-6">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-white/90 mb-3 tracking-wide">
                📧 Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  type="email"
                  className={`w-full pl-12 pr-4 py-4 text-lg bg-white/20 backdrop-blur-md rounded-2xl border-2 shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-400 hover:border-indigo-400 hover:shadow-2xl ${
                    errors.email
                      ? "border-red-400/70 bg-red-500/10 shadow-red-500/25"
                      : "border-white/40"
                  } text-white placeholder-white/60 font-semibold`}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: "" }));
                    }
                  }}
                />
              </div>
              {errors.email && (
                <p className="mt-2 flex items-center gap-1 text-red-300 text-sm font-medium">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-white/90 tracking-wide">
                  🔒 Password
                </label>
                <button
                  type="button"
                  className="text-sm font-semibold text-indigo-200 hover:text-white transition-colors px-2 py-1 rounded-lg backdrop-blur-sm hover:bg-white/10"
                >
                  Forgot?
                </button>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  className={`w-full pl-12 pr-4 py-4 text-lg bg-white/20 backdrop-blur-md rounded-2xl border-2 shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-400 hover:border-indigo-400 hover:shadow-2xl ${
                    errors.password
                      ? "border-red-400/70 bg-red-500/10 shadow-red-500/25"
                      : "border-white/40"
                  } text-white placeholder-white/60 font-semibold`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: "" }));
                    }
                  }}
                />
              </div>
              {errors.password && (
                <p className="mt-2 flex items-center gap-1 text-red-300 text-sm font-medium">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></span>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white font-black text-xl py-5 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/50 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14" />
                </svg>
                Sign In
              </span>
              <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center rounded-2xl"></div>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-10 pt-8 border-t-2 border-white/20 text-center">
            <p className="text-lg text-white/80 font-semibold">
              New here?{" "}
              <button
                type="button"
                className="text-indigo-200 hover:text-white font-black bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl backdrop-blur-md border border-white/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 inline-block"
                onClick={() => navigate("/register")}
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}

export default Login;
