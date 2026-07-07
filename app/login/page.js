"use client";

import "@/styles/Login.css";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
    const roles = [
        {
            value: "patient",
            label: "Patient",
            icon: "fa-solid fa-user",
        },
        {
            value: "doctor",
            label: "Doctor",
            icon: "fa-solid fa-user-doctor",
        },
        {
            value: "admin",
            label: "Admin",
            icon: "fa-solid fa-user-shield",
        },
    ];

    const [role, setRole] = useState("patient");
    const [form, setForm] = useState({ email: "", password: "", remember: false })



    const handleInput = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));

    }

    const handleSubmit = (e) => {
        e.preventDefault();

        setForm({ email: "", password: "", remember: false });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const isDisabled =
        !emailRegex.test(form.email.trim()) ||
        !form.password.trim();

    return (
        <div className="container">
            <div className="input-container">

                <h1>Medicore</h1>
                <p style={{ color: "#6B7280" }}>
                    Login to your account
                </p>

                <div className="hrLine">
                    <span></span>
                    <p>Login As</p>
                    <span></span>
                </div>

                <div className="loginAsContanainer">
                    {roles.map((item) => (
                        <label
                            key={item.value}
                            htmlFor={item.value}
                            className={`login-card ${role === item.value ? "active" : ""
                                }`}
                        >
                            <i className={item.icon}></i>

                            <h4>{item.label}</h4>

                            <input
                                type="radio"
                                id={item.value}
                                name="role"
                                value={item.value}
                                checked={role === item.value}
                                onChange={(e) => setRole(e.target.value)}
                            />
                        </label>
                    ))}
                </div>

                <div className="hrLine">
                    <span></span>
                    <p>or</p>
                    <span></span>
                </div>

                <div className="input">
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        placeholder="Email"
                        onChange={handleInput}
                    />
                </div>

                <div className="input">
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        id="password"
                        placeholder="Password"
                        onChange={handleInput}
                    />
                </div>

                <div className="login-button">

                    <div className="login-links">
                        <div className="forgot-btn">
                            <input
                                type="checkbox"
                                id="remember"
                                name="remember"
                                value={form.remember}
                            />
                            <label htmlFor="remember">
                                Remember me
                            </label>
                        </div>

                        <Link
                            href="/forgot"
                            className="forgotLink"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    <button onClick={handleSubmit} disabled={isDisabled}>
                        Login as {role.charAt(0).toUpperCase() + role.slice(1)}
                    </button>

                    <div
                        className="login-links"
                        style={{ marginTop: "10px" }}
                    >
                        <label>
                            No account?{" "}
                            <Link
                                href="/register"
                                className="forgotLink"
                            >
                                Register
                            </Link>
                        </label>
                    </div>

                </div>

            </div>
        </div>
    );
}