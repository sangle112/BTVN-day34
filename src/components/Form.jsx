import { useEffect, useRef, useState } from "react";
import "./Form.css";

export default function Form({ onSubmit, OTPLength }) {
  const [otp, setOtp] = useState(Array(OTPLength).fill(""));
  const [dark, setDark] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTPLength - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = otp.join("");
    if (value.length === OTPLength) {
      onSubmit(value);
    }
  };

  return (
    <div className={dark ? "wrapper dark" : "wrapper"}>
      <form className="otp-card" onSubmit={handleSubmit}>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDark(!dark)}
        >
          {dark ? " Light" : " Dark"}
        </button>

        <h2 className="title">Xác thực OTP</h2>
        <p className="subtitle">Nhập mã gồm {OTPLength} chữ số</p>

        <div className="otp-box">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              maxLength={1}
              className="otp-input"
            />
          ))}
        </div>

        <button className="otp-btn">Xác nhận</button>
      </form>
    </div>
  );
}
