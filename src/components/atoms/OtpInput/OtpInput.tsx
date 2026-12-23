"use client";

import { useRef, KeyboardEvent, ClipboardEvent } from "react";
import styles from "./OtpInput.module.css";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: boolean;
}

export default function OtpInput({ value, onChange, length = 6, error = false }: OtpInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.padEnd(length, "").split("").slice(0, length);

  const focusAt = (idx: number) => {
    const target = inputRefs.current[Math.min(Math.max(0, idx), length - 1)];
    target?.focus();
  };

  const handleChange = (idx: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    const newDigits = [...digits];
    newDigits[idx] = digit;
    onChange(newDigits.join(""));
    if (digit && idx < length - 1) focusAt(idx + 1);
  };

  const handleKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newDigits = [...digits];
      if (newDigits[idx]) {
        newDigits[idx] = "";
        onChange(newDigits.join(""));
      } else if (idx > 0) {
        newDigits[idx - 1] = "";
        onChange(newDigits.join(""));
        focusAt(idx - 1);
      }
    } else if (e.key === "ArrowLeft") {
      focusAt(idx - 1);
    } else if (e.key === "ArrowRight") {
      focusAt(idx + 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pasted.padEnd(length, ""));
    focusAt(Math.min(pasted.length, length - 1));
  };

  return (
    <div className={styles.otpRow} role="group" aria-label="OTP verification code">
      {Array.from({ length }).map((_, idx) => (
        <input
          key={idx}
          ref={(el) => { inputRefs.current[idx] = el; }}
          id={`otp-digit-${idx}`}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digits[idx] || ""}
          className={`${styles.otpBox} ${error ? styles.otpBoxError : ""}`}
          onChange={(e) => handleChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          autoComplete="one-time-code"
          aria-label={`Digit ${idx + 1}`}
        />
      ))}
    </div>
  );
}
