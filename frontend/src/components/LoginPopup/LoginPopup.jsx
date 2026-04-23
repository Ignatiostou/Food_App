import React from "react";
import "./LoginPopup.css";
import { useState, useContext } from "react";
import { assets } from "../../assets/assets";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";

const LoginPopup = ({ setShowLogin }) => {
    const { url, setToken } = useContext(StoreContext);
    const [currState, setCurrState] = useState("Login");
    const [data, setData] = useState({
        username: "",
        email: "",
        password: ""
    });
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    };

    const onLogin = async (event) => {
        event.preventDefault();
        
        if (currState === "Sign Up" && !agreeToTerms) {
            alert("Please agree to the terms and conditions");
            return;
        }

        let newUrl = url;
        if (currState === "Login") {
            newUrl += "/api/user/login";
        } else {
            newUrl += "/api/user/register";
        }

        try {
            const response = await axios.post(newUrl, data);
            
            if (response.data.success) {
                setToken(response.data.token);
                localStorage.setItem("token", response.data.token);
                setShowLogin(false);
                alert(currState === "Login" ? "Login successful!" : "Account created successfully!");
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Error:", error);
            alert(error.response?.data?.message || "An error occurred");
        }
    };

    return (
        <div className="login-popup">
            <form className="login-popup-container" onSubmit={onLogin}>
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img 
                        onClick={() => setShowLogin(false)} 
                        src={assets.cross_icon} 
                        alt="Close"
                        className="login-popup-close-icon"
                    />
                </div>

                <div className="login-form-inputs">
                    {currState === "Sign Up" && (
                        <div className="login-form-group">
                            <label htmlFor="username">Full Name</label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={data.username}
                                onChange={onChangeHandler}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>
                    )}

                    <div className="login-form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={data.email}
                            onChange={onChangeHandler}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="login-form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={data.password}
                            onChange={onChangeHandler}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                </div>

                <div className="login-popup-condition">
                    <input 
                        type="checkbox" 
                        id="terms" 
                        checked={agreeToTerms}
                        onChange={(e) => setAgreeToTerms(e.target.checked)}
                        required={currState === "Sign Up"}
                    />
                    <label htmlFor="terms">
                        By continuing, I agree to the terms of use & privacy policy
                    </label>
                </div>

                <button type="submit" className="login-submit-btn">
                    {currState === "Sign Up" ? "Create account" : "Login"}
                </button>

                <div className="login-divider">
                    <span>or continue with</span>
                </div>

                <div className="social-login-buttons">
                    <button type="button" className="social-login-btn">
                        <img src={assets.google_icon} alt="Google" />
                        Google
                    </button>
                    <button type="button" className="social-login-btn">
                        <img src={assets.facebook_icon} alt="Facebook" />
                        Facebook
                    </button>
                </div>

                <div className="login-switch">
                    {currState === "Login" ? (
                        <>
                            Create a new account?{" "}
                            <button type="button" onClick={() => setCurrState("Sign Up")}>
                                Sign Up
                            </button>
                        </>
                    ) : (
                        <>
                            Already have an account?{" "}
                            <button type="button" onClick={() => setCurrState("Login")}>
                                Login
                            </button>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
};

export default LoginPopup;
