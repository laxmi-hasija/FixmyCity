import { useState } from "react";
import { Link } from "react-router-dom";
import "../Css/ForgotPassword.css";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleEmailSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    setStep(2);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();

    if (otp === "123456") {
      setStep(3);
    } else {
      alert("Invalid OTP");
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Password reset successfully!");
    setStep(1);
  };

  return (
    <section className="forgotPasswordPage">
      <div className="forgotPasswordCard">

        {/* Step 1 */}
        {step === 1 && (
          <>
            <h1>Forgot Password?</h1>

            <p>
              Enter your registered email address to reset your password.
            </p>

            <form onSubmit={handleEmailSubmit}>
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button type="submit">
                Send OTP
              </button>
            </form>

            <Link to="/login">
              Back to Login
            </Link>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            <h1>Verify OTP</h1>

            <p>
              Enter the OTP sent to your email.
            </p>

            <form onSubmit={handleOtpSubmit}>
              <label htmlFor="otp">OTP</label>

              <input
                type="text"
                id="otp"
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />

              <button type="submit">
                Verify OTP
              </button>
            </form>

            <button type="button" onClick={() => setStep(1)}>
              Change Email
            </button>
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <h1>Reset Password</h1>

            <p>Create a new password for your account.</p>

            <form onSubmit={handlePasswordSubmit}>
              <label htmlFor="password">New Password</label>

              <input
                type="password"
                id="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button type="submit">
                Reset Password
              </button>
            </form>
          </>
        )}

      </div>
    </section>
  );
}