"use client";
import "@/styles/Login.css";
import Link from "next/link";
import { useState } from "react";
import { registerUser } from "@/services/auth.services";

export default function Register() {
    const [role, setRole] = useState("patient");
    const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" })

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
    ];

    const handleInput = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));

    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await registerUser(role);
            console.log(data)
        }
        catch (e) {
            console.log(e);
        }
        setForm({ name: "", email: "", password: "", confirmPassword: "" });

    }

    const isDisabled = !form.name.trim() || !form.email.trim() || !form.password.trim() || !form.confirmPassword.trim();
    const isMatched = form.password && form.password != form.confirmPassword && form.confirmPassword;

    return (
        <div className="container">
            <div className="input-container">

                <h1>Medicore</h1>
                <p style={{ color: "#6B7280" }}>
                    Create your account
                </p>

                <div className="hrLine">
                    <span></span>
                    <p>Register As</p>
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
                    <p>Details</p>
                    <span></span>
                </div>

                {isMatched && <div className="error" style={{ color: "red", fontSize: "13px" }}>Password not matched!</div>}

                <div className="input">
                    <input
                        type="text"
                        id="name"
                        placeholder="Full Name"
                        name="name"
                        value={form.name}
                        onChange={handleInput}
                    />
                </div>

                <div className="input">
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        placeholder="Email Address"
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

                <div className="input">
                    <input
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        id="confirmPassword"
                        placeholder="Confirm Password"
                        onChange={handleInput}
                    />
                </div>

                <div className={`login-button`}>
                    <button onClick={handleSubmit} disabled={isDisabled || isMatched}>
                        Create {role === "patient" ? "Patient" : "Doctor"} Account
                    </button>

                    <div
                        className="login-links"
                        style={{
                            marginTop: "10px",
                            justifyContent: "center",
                        }}
                    >
                        <label>
                            Already have an account?{" "}
                            <Link
                                className="forgotLink"
                                href="/login"
                            >
                                Login
                            </Link>
                        </label>
                    </div>
                </div>

            </div>
        </div>
    );
}