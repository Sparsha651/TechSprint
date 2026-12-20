"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import AuthLayout from "../../components/common/AuthLayout";
import AuthButton from "../../components/common/AuthButton";

import { auth, database } from "@/lib/firebase";
import { verifyPhoneOtp, sendPhoneOtp } from "@/lib/phoneAuth";

import { signOut } from "firebase/auth";
import { ref, get, set } from "firebase/database";

import "./page.css";

export default function VerifyOTP() {
    const router = useRouter();

    const [otp, setOtp] = useState("");
    const [phone, setPhone] = useState("");
    const [type, setType] = useState("login");
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setPhone(params.get("phone") || "");
        setType(params.get("type") || "login");
    }, []);

    const handleVerify = async () => {
        if (otp.length !== 6) {
            alert("Please enter the complete 6-digit OTP.");
            return;
        }

        try {
            setLoading(true);

            const userCredential = await verifyPhoneOtp(otp);
            const user = userCredential.user;

            const userRef = ref(database, `users/${user.uid}`);
            const snapshot = await get(userRef);

            if (type === "signup") {
                if (snapshot.exists()) {
                    await signOut(auth);
                    alert("This account already exists. Please login.");
                    router.push("/login");
                    return;
                }

                const savedData = sessionStorage.getItem(
                    "acreAuraSignupData"
                );

                if (!savedData) {
                    await signOut(auth);
                    throw new Error(
                        "Signup details not found. Please sign up again."
                    );
                }

                const formData = JSON.parse(savedData);

                await set(userRef, {
                    ...formData,
                    phone: user.phoneNumber,
                    uid: user.uid,
                    createdAt: Date.now(),
                });

                sessionStorage.removeItem("acreAuraSignupData");
            } else {
                if (!snapshot.exists()) {
                    await signOut(auth);
                    throw new Error(
                        "No AcreAura profile found. Please sign up first."
                    );
                }
            }

            sessionStorage.removeItem("acreAuraVerificationId");

            alert("Phone number verified successfully!");
            router.push("/home");

        } catch (error) {
            console.error("OTP verification error:", error);
            alert(error.message || "OTP verification failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        if (!phone) {
            alert("Phone number not found. Please go back and try again.");
            return;
        }

        try {
            setResending(true);
            setOtp("");

            await sendPhoneOtp(phone);

            alert("A new OTP has been sent.");
        } catch (error) {
            console.error("Resend OTP error:", error);
            alert(error.message || "Unable to resend OTP.");
        } finally {
            setResending(false);
        }
    };

    return (
        <AuthLayout>
            <section className="verify-section">
                <div className="verify-card">
                    <div className="otp-icon">✉</div>

                    <h1>Verify Your Number</h1>

                    <p className="description">
                        Enter the 6-digit verification code
                        sent to your mobile number.
                    </p>

                    <p className="phone-number">
                        {phone || "Your registered mobile number"}
                    </p>

                    <label>Enter OTP</label>

                    <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="------"
                        value={otp}
                        onChange={(e) =>
                            setOtp(
                                e.target.value.replace(/\D/g, "").slice(0, 6)
                            )
                        }
                    />

                    <div id="recaptcha-container"></div>

                    <AuthButton onClick={handleVerify}>
                        {loading ? "Verifying..." : "Verify & Continue"}
                    </AuthButton>

                    <p className="resend-text">
                        Didn't receive the OTP?
                    </p>

                    <button
                        className="resend-button"
                        onClick={handleResend}
                        disabled={resending || loading}
                    >
                        {resending ? "Sending..." : "Resend OTP"}
                    </button>

                    <button
                        className="change-number"
                        onClick={() =>
                            router.push(
                                type === "signup" ? "/signup" : "/login"
                            )
                        }
                    >
                        ← Change Mobile Number
                    </button>
                </div>

                <p className="bottom-text">
                    Your Property Journey Starts Here
                </p>
            </section>
        </AuthLayout>
    );
}