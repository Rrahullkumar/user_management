"use client"
import React, { useState } from "react";
import styles from "./page.module.css";
import { Router, useRouter } from "next/navigation";
import Error from "next/error";

const page = () => {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        profile_picture: null,
    });

    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('')

    const router = useRouter();

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "profile_picture") {
            const file = files[0];
            setFormData((prev) => ({ ...prev, profile_picture: file }));
            setPreview(file ? URL.createObjectURL(file) : null);
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!window.confirm("Are you sure you want to register ?")) return;

        const data = new FormData();
        data.append("first_name", formData.first_name);
        data.append("last_name", formData.last_name);
        data.append("email", formData.email);
        data.append("password", formData.password);
        if (formData.profile_picture) {
            data.append("profile_picture", formData.profile_picture);
        }

        try {
            const res = await fetch("/api/register", {
                method: "POST",
                body: data,
            });

            const result = await res.json();

            if (res.ok) {
                alert("Registration successful!");
                // Redirect if needed
                router.push("../login")
            } else {
                setError(result.error || "Registration failed");
            }
        } catch (error) {
            setError("Server Error");
        }
    };


    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <h2 className={styles.title}>Create your account</h2>

                <div className={styles.inputGroup}>
                    <label htmlFor="first_name" className={styles.label}>First Name</label>
                    <input
                        type="text"
                        id="first_name"
                        name="first_name"
                        className={styles.input}
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your first name"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="last_name" className={styles.label}>Last Name</label>
                    <input
                        type="text"
                        id="last_name"
                        name="last_name"
                        className={styles.input}
                        value={formData.last_name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your last name"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className={styles.input}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        className={styles.input}
                        value={formData.password}
                        onChange={handleChange}
                        required
                        placeholder="Create a password"
                        minLength={6}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="profile_picture" className={styles.label}>
                        Profile Picture
                    </label>
                    <input
                        type="file"
                        id="profile_picture"
                        name="profile_picture"
                        accept="image/*"
                        className={styles.fileInput}
                        onChange={handleChange}
                    />
                    {preview && (
                        <img
                            src={preview}
                            alt="Profile Preview"
                            className={styles.previewImage}
                        />
                    )}
                </div>

                <button type="submit" className={styles.submitButton}>
                    Register
                </button>
            </form>
        </div>
    );
};

export default page;
