import React, { useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const res = await axios.post("http://localhost:8080/api/auth/login", {
                email: email.trim(),
                password: password.trim(),
            });

            // ✅ Save full user object
            localStorage.setItem("user", JSON.stringify(res.data));

            // ✅ (BEST PRACTICE) also store username separately
            localStorage.setItem("username", res.data.username || "");

            // 🔥 clear fields after login
            setEmail("");
            setPassword("");

            navigate("/home");

        } catch (err) {
            console.error(err);
            alert("Invalid email or password");
        }
    };

    return (
        <div className="login-container">

            <div className="login-box">

                {/* Email */}
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    autoComplete="off"
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    autoComplete="new-password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* Button */}
                <button onClick={handleLogin}>Login</button>

                {/* Register */}
                <p>
                    Don't have account?{" "}
                    <span
                        style={{ color: "#3b82f6", cursor: "pointer" }}
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </span>
                </p>

            </div>

        </div>
    );
}

export default Login;