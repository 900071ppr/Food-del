import React, { useState, useContext } from 'react';
import './Loginpopup.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/Storecontext';
import axios from "axios";

const Loginpopup = ({ setShowlogin }) => {
  const { url, setToken } = useContext(StoreContext);

  const [currState, setCurrState] = useState("login"); // 'login' or 'signup'
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Handle input changes
  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  // Switch between Login and Sign Up
  const switchState = (state) => {
    setCurrState(state);
    setData({ name: "", email: "", password: "" });
    setErrorMessage("");
    setTermsAccepted(false);
  };

  // Handle Login / Register
  const onLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      let endpoint = currState === "login" ? "/api/user/login" : "/api/user/register";
      const newUrl = url + endpoint;

      const payload = { email: data.email, password: data.password };
      if (currState === "signup") payload.name = data.name;

      const response = await axios.post(newUrl, payload);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setShowlogin(false);
      } else {
        setErrorMessage(response.data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Login/Register Error:", error);
      setErrorMessage("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState === "login" ? "Login" : "Sign Up"}</h2>
          <img 
            onClick={() => setShowlogin(false)} 
            src={assets.cross_icon} 
            alt="Close login popup" 
          />
        </div>

        <div className="login-popup-inputs">
          {currState === "signup" && (
            <input
              name='name'
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder="Your name"
              required
            />
          )}
          <input
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Your email"
            required
          />
          <div className="password-container">
            <input
              name='password'
              onChange={onChangeHandler}
              value={data.password}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
            <span 
              className="toggle-password"
              onClick={() => setShowPassword(prev => !prev)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>
        </div>

        {currState === "signup" && (
          <div className="login-popup-condition">
            <input 
              type="checkbox" 
              checked={termsAccepted} 
              onChange={() => setTermsAccepted(prev => !prev)} 
              required 
            />
            <p>By continuing, I agree to the Terms of Use & Privacy Policy</p>
          </div>
        )}

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : currState === "signup" ? "Create Account" : "Login"}
        </button>

        {currState === "login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => switchState("signup")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => switchState("login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Loginpopup;
