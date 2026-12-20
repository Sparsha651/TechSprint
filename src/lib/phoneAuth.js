import {
  PhoneAuthProvider,
  RecaptchaVerifier,
  signInWithCredential,
} from "firebase/auth";

import { auth } from "./firebase";

export async function sendPhoneOtp(phone) {
  let verifier;

  try {
    verifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "invisible",
    });

    const provider = new PhoneAuthProvider(auth);

    const verificationId = await provider.verifyPhoneNumber(
      phone,
      verifier
    );

    sessionStorage.setItem(
      "acreAuraVerificationId",
      verificationId
    );

    return true;
  } catch (error) {
    console.error("OTP sending error:", error);
    throw error;
  } finally {
    if (verifier) {
      verifier.clear();
    }
  }
}

export async function verifyPhoneOtp(code) {
  const verificationId = sessionStorage.getItem(
    "acreAuraVerificationId"
  );

  if (!verificationId) {
    throw new Error("OTP session expired. Please request a new OTP.");
  }

  const credential = PhoneAuthProvider.credential(
    verificationId,
    code
  );

  return await signInWithCredential(auth, credential);
}