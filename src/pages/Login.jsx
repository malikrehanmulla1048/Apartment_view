import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { login } from "../auth";
import BrandLogo from "../components/BrandLogo";

function Login({ user, onLogin }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const registered = Boolean(location.state?.registered);

    if (user) {
        return <Navigate to="/" replace />;
    }

    function handleLogin(e) {
        e.preventDefault();

        const loggedInUser = login(email, password);

        if (!loggedInUser) {
            setMessage("Invalid email or password!");
            return;
        }

        if (onLogin) {
            onLogin(loggedInUser);
        }
        navigate("/", { replace: true });
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-brand">
                    <BrandLogo size={46} subtitle="Smart Residence Suite" />
                </div>
                <h2>Welcome Back!</h2>
                <p className="auth-subtitle">Login to manage your apartment community.</p>

                {registered && (
                    <p className="success-message">
                        Registration successful! Please login.
                    </p>
                )}

                <form onSubmit={handleLogin}>
                    <label htmlFor="login-email">Email Address</label>
                    <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />

                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />

                    {message && <p className="error-message">{message}</p>}

                    <button type="submit">Login</button>
                </form>

                <p className="auth-footer">
                    New resident? <Link to="/register">Create Account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
