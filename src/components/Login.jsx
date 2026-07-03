import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
  // 'signin' or 'signup' mode
  const [authMode, setAuthMode] = useState("signin"); 
  
  // Form fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Loading state during API calls
  const [isLoading, setIsLoading] = useState(false);

  // CHANGE THIS TO THE EXACT URL/PORT OF YOUR JAVA AUTH/USER MICROSERVICE
const BACKEND_AUTH_URL = "http://localhost:8086/api/auth";


  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (authMode === "signin") {
      // Real Spring Boot Sign In Logic
      try {
        const loginPayload = {
          username: username.trim(),
          password: password
        };
        
        // Frontend hits your Java Login Endpoint
        const response = await axios.post(`${BACKEND_AUTH_URL}/login`, loginPayload);
        
        // If your Spring Boot returns success, unlock the main UI dashboard
        alert("Login successful!");
        onLogin(username); 
      } catch (error) {
        console.error("Login verification failed:", error);
        alert(error.response?.data?.message || "Invalid credentials or Backend Auth-Service is offline.");
      } finally {
        setIsLoading(false);
      }
    } else {
      // Real Spring Boot Create Account Logic
      if (!username.trim() || !email.trim() || !password.trim()) {
        alert("Please fill in all fields.");
        setIsLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        setIsLoading(false);
        return;
      }
      
      try {
        const signupPayload = {
          username: username.trim(),
          email: email.trim(),
          password: password
        };

        // Frontend pushes fields into your Java Database Mapping Model
        await axios.post(`${BACKEND_AUTH_URL}/register`, signupPayload);
        
        alert("Account successfully created and saved to database! Please sign in now.");
        
        // Clear variables and switch screen view seamlessly back to Sign In
        setPassword("");
        setConfirmPassword("");
        setAuthMode("signin");
      } catch (error) {
        console.error("Account registration failed:", error);
        alert(error.response?.data?.message || "Registration failed. Verify your database connection.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="login-screen-wrapper">
      <div className="login-card-container compact-mode">
        
        {/* LEFT PANEL: Professional Input Handling Container */}
        <div className="form-inner-content refined-padding">
          <h2>FoodApplication</h2>
          
          {authMode === "signin" ? (
            <>
              <p className="sub-headline">Login to browse and order delicious food items</p>
              <form onSubmit={handleSubmit}>
                <div className="form-input-field dense-spacing">
                  <label>Username / Email</label>
                  <input 
                    type="text" 
                    placeholder="Enter your username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    disabled={isLoading}
                    required 
                  />
                </div>
                <div className="form-input-field dense-spacing">
                  <label>Password</label>
                  <input 
                    type="password" 
                    placeholder="Enter your password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    disabled={isLoading}
                    required 
                  />
                </div>
                <button type="submit" className="login-action-btn premium-pill" disabled={isLoading}>
                  {isLoading ? "Verifying..." : "Sign In"}
                </button>
              </form>
              <p className="toggle-auth-msg font-small">
                Don't have an account?{" "}
                <span className="toggle-auth-link" onClick={() => !isLoading && setAuthMode("signup")}>
                  Create now
                </span>
              </p>
            </>
          ) : (
            <>
              <p className="sub-headline">Create your credentials to explore our food platform</p>
              <form onSubmit={handleSubmit} className="scrollable-signup-form">
                <div className="form-input-field dense-spacing">
                  <label>Pick a Username</label>
                  <input 
                    type="text" 
                    placeholder="e.g., santosh_kumar" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    disabled={isLoading}
                    required 
                  />
                </div>
                <div className="form-input-field dense-spacing">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    placeholder="example@gmail.com" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    disabled={isLoading}
                    required 
                  />
                </div>
                <div className="form-input-field dense-spacing">
                  <label>Password</label>
                  <input 
                    type="password" 
                    placeholder="Create a password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    disabled={isLoading}
                    required 
                />
                </div>
                <div className="form-input-field dense-spacing">
                  <label>Confirm Password</label>
                  <input 
                    type="password" 
                    placeholder="Re-type your password" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)} 
                    disabled={isLoading}
                    required 
                  />
                </div>
                <button type="submit" className="login-action-btn registration-theme premium-pill" disabled={isLoading}>
                  {isLoading ? "Registering..." : "Register Account"}
                </button>
              </form>
              <p className="toggle-auth-msg font-small">
                Already have an account?{" "}
                <span className="toggle-auth-link" onClick={() => !isLoading && setAuthMode("signin")}>
                  Sign In instead
                </span>
              </p>
            </>
          )}
        </div>

        {/* RIGHT PANEL: Completely Clean Minimal Solid Green Panel */}
        <div className="minimal-brand-side-panel">
          {/* Absolute clean solid aesthetic */}
        </div>

      </div>
    </div>
  );
}

export default Login;
