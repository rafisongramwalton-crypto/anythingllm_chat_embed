import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth.jsx";
import AnythingLLMIcon from "@/assets/anything-llm-icon.svg";
import { User, Lock } from "@phosphor-icons/react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    const success = await login(username, password);
    if (!success) {
      setError("Invalid username or password!");
    }
  };

  const formElementStyle = {
    height: '40px',
    boxSizing: 'border-box',
  };

  return (
    <div className="allm-flex allm-flex-col allm-items-center allm-justify-center allm-h-full allm-w-full allm-bg-gray-50">
      <div className="allm-w-full allm-max-w-xs allm-p-6 allm-space-y-4 allm-bg-white allm-rounded-lg allm-shadow-md">
        <div className="allm-flex allm-flex-col allm-items-center">
          <img
            src={AnythingLLMIcon}
            alt="AnythingLLM Logo"
            className="allm-w-12 allm-h-12 allm-mb-2"
          />
          <h2 className="allm-text-xl allm-font-bold allm-text-center allm-text-gray-900">
            Login to Chat
          </h2>
        </div>
        <div className="allm-px-4">
          <form className="allm-space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="username"
                className="allm-block allm-text-sm allm-font-medium allm-text-gray-700"
              >
                Username
              </label>
              <div className="allm-mt-1 allm-relative allm-rounded-md allm-shadow-sm">
                <div className="allm-pointer-events-none allm-absolute allm-inset-y-0 allm-left-0 allm-flex allm-items-center allm-pl-3">
                  <User className="allm-h-5 allm-w-5 allm-text-gray-400" />
                </div>
                <input
                  id="username"
                  type="text"
                  placeholder="Username"
                  className="allm-block allm-w-full allm-rounded-md allm-border-gray-300 allm-pl-10 focus:allm-border-blue-500 focus:allm-ring-blue-500 sm:allm-text-sm"
                  style={formElementStyle}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="password"
                className="allm-block allm-text-sm allm-font-medium allm-text-gray-700"
              >
                Password
              </label>
              <div className="allm-mt-1 allm-relative allm-rounded-md allm-shadow-sm">
                <div className="allm-pointer-events-none allm-absolute allm-inset-y-0 allm-left-0 allm-flex allm-items-center allm-pl-3">
                  <Lock className="allm-h-5 allm-w-5 allm-text-gray-400" />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  className="allm-block allm-w-full allm-rounded-md allm-border-gray-300 allm-pl-10 focus:allm-border-blue-500 focus:allm-ring-blue-500 sm:allm-text-sm"
                  style={formElementStyle}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            {error && (
              <p className="allm-text-sm allm-text-red-600 allm-text-center">
                {error}
              </p>
            )}
            <div>
              <button
                type="submit"
                className="allm-flex allm-w-full allm-justify-center allm-items-center allm-rounded-md allm-border allm-border-transparent allm-bg-blue-600 allm-px-4 allm-text-sm allm-font-medium allm-text-white allm-shadow-sm hover:allm-bg-blue-700 focus:allm-outline-none focus:allm-ring-2 focus:allm-ring-blue-500 focus:allm-ring-offset-2"
                style={formElementStyle}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
