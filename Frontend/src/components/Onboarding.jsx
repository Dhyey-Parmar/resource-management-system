// Onboarding.jsx
import { useState } from "react";
import { useAuth } from "./authorization.jsx";
import { authAPI } from "../services/api.js";
import "./Onboarding.css";

function Onboarding() {
  const { login } = useAuth();
  
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // clear error on typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        // Login Flow
        const res = await authAPI.login({
          email: formData.email,
          password: formData.password,
        });
        login(res.user, res.token);
      } else {
        // Register Flow
        await authAPI.register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });
        setSuccess("Registration successful! Please log in.");
        setIsLogin(true); // Switch to login tab
        setFormData({ ...formData, password: "" }); // Clear password
      }
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError("");
    setSuccess("");
    setFormData({ ...formData, password: "" }); // Clean password on switch
  };

  return (
    <div className="onboarding-container">
      <form className="onboarding-card" onSubmit={handleSubmit}>
        <h2 key={isLogin ? 'login' : 'register'} className="fade-in">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>
        
        {error && <div className="message error-message fade-in">{error}</div>}
        {success && <div className="message success-message fade-in">{success}</div>}

        <div className="fade-in" key={`form-${isLogin ? 'login' : 'register'}`}>
          {!isLogin && (
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                required
                onChange={handleChange}
              />
            </div>
          )}

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              required
              onChange={handleChange}
            />
          </div>
          
          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              required
              onChange={handleChange}
            />
          </div>

          {!isLogin && (
            <div className="input-group">
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : (isLogin ? "Sign In" : "Sign Up")}
          </button>
        </div>

        <p className="toggle-text" onClick={toggleMode}>
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </p>
      </form>
    </div>
  );
}

export default Onboarding;
