import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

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

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) {
      setError("Please fix the highlighted errors and try again.");
      return;
    }

    // Dummy success
    navigate("/login");
  };

  const clearError = (field) => {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-900 to-indigo-900 relative">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-40 left-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl animate-bounce animate-ping"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white/30 rounded-full animate-ping" style={{animationDuration: '3s'}}></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-emerald-200/50 rounded-full animate-ping" style={{animationDuration: '2s', animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-teal-200/40 rounded-full animate-ping" style={{animationDuration: '4s'}}></div>
        <div className="absolute bottom-20 right-32 w-2 h-2 bg-indigo-200/40 rounded-full animate-ping" style={{animationDuration: '2.5s', animationDelay: '0.5s'}}></div>
      </div>

      <div className="w-full max-w-lg relative z-10 px-6 md:px-0 animate-float">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/30">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent tracking-tight mb-3 drop-shadow-lg">
            Create Account
          </h1>
          <p className="text-lg text-white/80 backdrop-blur-sm px-6 py-2 rounded-xl bg-white/10 border border-white/20 font-medium">
            Join us and start planning your success
          </p>
        </div>

        {/* Glassmorphism Card */}
        <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-10 shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
          
          {/* Form-level error */}
          {error && (
            <div className="mb-8 flex items-center gap-3 rounded-2xl border-2 border-red-400/50 bg-gradient-to-r from-red-500/20 to-pink-500/20 px-6 py-4 text-white backdrop-blur-md shadow-xl animate-pulse">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-ping"></div>
              <p className="font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleRegister} noValidate className="space-y-6">
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold text-white/90 mb-3 tracking-wide">
                👤 Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  type="text"
                  className={`w-full pl-12 pr-4 py-4 text-lg bg-white/20 backdrop-blur-md rounded-2xl border-2 shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 focus:border-emerald-400 hover:border-emerald-400 hover:shadow-2xl ${
                    errors.name
                      ? "border-red-400/70 bg-red-500/10 shadow-red-500/25"
                      : "border-white/40"
                  } text-white placeholder-white/60 font-semibold`}
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError('name');
                  }}
                />
              </div>
              {errors.name && (
                <p className="mt-2 flex items-center gap-1 text-red-300 text-sm font-medium">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></span>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-white/90 mb-3 tracking-wide">
                📧 Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  type="email"
                  className={`w-full pl-12 pr-4 py-4 text-lg bg-white/20 backdrop-blur-md rounded-2xl border-2 shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 focus:border-emerald-400 hover:border-emerald-400 hover:shadow-2xl ${
                    errors.email
                      ? "border-red-400/70 bg-red-500/10 shadow-red-500/25"
                      : "border-white/40"
                  } text-white placeholder-white/60 font-semibold`}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError('email');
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
                  className="text-sm font-semibold text-emerald-200 hover:text-white transition-colors px-2 py-1 rounded-lg backdrop-blur-sm hover:bg-white/10"
                >
                  Forgot?
                </button>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  className={`w-full pl-12 pr-4 py-4 text-lg bg-white/20 backdrop-blur-md rounded-2xl border-2 shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 focus:border-emerald-400 hover:border-emerald-400 hover:shadow-2xl ${
                    errors.password
                      ? "border-red-400/70 bg-red-500/10 shadow-red-500/25"
                      : "border-white/40"
                  } text-white placeholder-white/60 font-semibold`}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError('password');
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
              className="group w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500 hover:from-emerald-600 hover:via-teal-600 hover:to-indigo-600 text-white font-black text-xl py-5 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/50 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Create Account
              </span>
              <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center rounded-2xl"></div>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-10 pt-8 border-t-2 border-white/20 text-center">
            <p className="text-lg text-white/80 font-semibold">
              Already have an account?{" "}
              <button
                type="button"
                className="text-emerald-200 hover:text-white font-black bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl backdrop-blur-md border border-white/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 inline-block"
                onClick={() => navigate("/login")}
              >
                Sign In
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

export default Register;
