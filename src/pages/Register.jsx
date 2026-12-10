import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { register } from "../auth";
import BrandLogo from "../components/BrandLogo";

function Register({ user }) {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    if (user) {
        return <Navigate to="/" replace />;
    }

    function handleRegister(e) {
        e.preventDefault();

        if (password.length < 6) {
            setMessage("Password must have at least 6 characters.");
            return;
        }

        const result = register(name, email, password);

        if (!result.success) {
            setMessage(result.message);
            return;
        }

        navigate("/login", { replace: true, state: { registered: true } });
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-brand">
                    <BrandLogo size={46} subtitle="Resident Onboarding" />
                </div>
                <h2>Create Resident Account</h2>
                <p className="auth-subtitle">Register to access your apartment dashboard.</p>

                <form onSubmit={handleRegister}>
                    <label htmlFor="register-name">Full Name</label>
                    <input
                        id="register-name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Enter your name"
                        required
                    />

                    <label htmlFor="register-email">Email Address</label>
                    <input
                        id="register-email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />

                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Create a password"
                        minLength={6}
                        required
                    />

                    {message && <p className="error-message">{message}</p>}

                    <button type="submit">Create Account</button>
                </form>

                <p className="auth-footer">
                    Already registered? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
